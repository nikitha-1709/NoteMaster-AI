 /* =========================================
   NOTEMASTER AI — FINAL DASHBOARD JS
========================================= */

document.addEventListener("DOMContentLoaded", async () => {
    const supabaseClient = window.supabaseClient;

    if (!supabaseClient) {
        alert("Supabase connection error. Check config.js");
        return;
    }

    // CHECK LOGIN
    const { data: sessionData, error: sessionError } =
        await supabaseClient.auth.getSession();

    if (sessionError || !sessionData.session) {
        window.location.href = "/static/login.html";
        return;
    }

    const user = sessionData.session.user;

    const userName =
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        user.email?.split("@")[0] ||
        "User";

    // HELPERS
    function setText(id, text) {
        const element = document.getElementById(id);
        if (element) element.textContent = text;
    }

    function escapeHTML(value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function safeFilename(value) {
        return String(value || "note")
            .replace(/[<>:"/\\|?*]/g, "")
            .trim()
            .replace(/\s+/g, "_")
            .slice(0, 80) || "note";
    }

    // USER INFORMATION
    setText("userName", userName);
    setText("welcomeName", userName);
    setText("userAvatar", userName.charAt(0).toUpperCase());

    // ELEMENTS
    const dashboardHome = document.getElementById("dashboardHome");
    const editorSection = document.getElementById("noteEditorSection");

    const createNoteButton = document.getElementById("createNoteBtn");
    const sidebarCreateButton = document.getElementById("sidebarCreateBtn");
    const emptyCreateButton = document.getElementById("emptyCreateBtn");

    const backButton = document.getElementById("backToDashboardBtn");
    const cancelButton = document.getElementById("cancelNoteBtn");
    const saveButton = document.getElementById("saveNoteBtn");

    const titleInput = document.getElementById("noteTitle");
    const contentInput = document.getElementById("noteContent");
    const categoryInput = document.getElementById("noteCategory");

    const searchInput = document.getElementById("searchInput");
    const notesGrid = document.getElementById("notesGrid");
    const emptyState = document.getElementById("emptyState");

    const emptyStateTitle = document.getElementById("emptyStateTitle");
    const emptyStateMessage = document.getElementById("emptyStateMessage");

    const filterButtons = document.querySelectorAll(".filter-btn");
    const sidebarLinks = document.querySelectorAll(
        ".sidebar-nav .nav-link[data-filter]"
    );

    const aiSummarizeButton = document.getElementById("aiSummarizeBtn");
    const aiSummaryContainer = document.getElementById("aiSummaryContainer");
    const aiSummaryText = document.getElementById("aiSummaryText");

    // AI NOTE CREATOR
    const aiCreatorPanel = document.getElementById("aiCreatorPanel");
    const aiTopicInput = document.getElementById("aiTopic");
    const aiStyleInput = document.getElementById("aiStyle");
    const aiLevelInput = document.getElementById("aiLevel");
    const generateNotesButton = document.getElementById("generateNotesBtn");
    const aiGeneratorStatus = document.getElementById("aiGeneratorStatus");

    // EXPORT
    const exportActions = document.getElementById("exportActions");
    const exportTxtButton = document.getElementById("exportTxtBtn");
    const exportPdfButton = document.getElementById("exportPdfBtn");

    // DATA
    let notes = [];
    let currentFilter = "all";
    let editingNoteId = null;
    let currentAISummary = "";
    let originalNoteContent = "";
    let aiCreatorMode = false;

    // STATISTICS
    function updateStatistics() {
        setText(
            "totalNotes",
            notes.filter(n => !n.is_archived).length
        );

        setText(
            "favoriteNotes",
            notes.filter(n => n.is_pinned && !n.is_archived).length
        );

        setText(
            "archivedNotes",
            notes.filter(n => n.is_archived).length
        );

        setText(
            "aiSummaries",
            notes.filter(n => n.summary?.trim()).length
        );
    }

    // LOAD NOTES
    async function loadNotes() {
        try {
            const { data, error } = await supabaseClient
                .from("notes")
                .select("*")
                .eq("user_id", user.id)
                .order("created_at", { ascending: false });

            if (error) throw error;

            notes = data || [];
            updateStatistics();
            applyFilters();

        } catch (error) {
            console.error("Loading notes error:", error);
            alert("Could not load notes. Check your internet connection.");
        }
    }

    // FILTER
    function applyFilters() {
        let filtered = [...notes];

        if (currentFilter === "all") {
            filtered = filtered.filter(note => !note.is_archived);
        }

        if (currentFilter === "recent") {
            filtered = filtered
                .filter(note => !note.is_archived)
                .sort((a, b) =>
                    new Date(b.created_at) - new Date(a.created_at)
                )
                .slice(0, 5);
        }

        if (currentFilter === "pinned") {
            filtered = filtered.filter(
                note => note.is_pinned && !note.is_archived
            );
        }

        if (currentFilter === "archived") {
            filtered = filtered.filter(note => note.is_archived);
        }

        const search = searchInput?.value.toLowerCase().trim() || "";

        if (search) {
            filtered = filtered.filter(note =>
                (note.title || "").toLowerCase().includes(search) ||
                (note.content || "").toLowerCase().includes(search) ||
                (note.category || "").toLowerCase().includes(search)
            );
        }

        displayNotes(filtered);
    }

    // DISPLAY NOTES
    function displayNotes(noteList) {
        if (!notesGrid) return;

        notesGrid.innerHTML = "";
        setText("notesCount", noteList.length);

        if (!noteList.length) {
            notesGrid.style.display = "none";

            if (emptyState) {
                emptyState.style.display = "block";
            }

            if (emptyStateTitle && emptyStateMessage) {
                if (searchInput?.value.trim()) {
                    emptyStateTitle.textContent = "No matching notes";
                    emptyStateMessage.textContent =
                        "Try searching with another word.";
                } else if (currentFilter === "pinned") {
                    emptyStateTitle.textContent = "No pinned notes";
                    emptyStateMessage =
                        "Pin your important notes to find them here.";
                } else if (currentFilter === "archived") {
                    emptyStateTitle.textContent = "No archived notes";
                    emptyStateMessage =
                        "Your archived notes will appear here.";
                } else if (currentFilter === "recent") {
                    emptyStateTitle.textContent = "No recent notes";
                    emptyStateMessage =
                        "Create a note to see it here.";
                } else {
                    emptyStateTitle.textContent = "No notes yet";
                    emptyStateMessage =
                        "Your workspace is empty. Create your first note.";
                }
            }

            return;
        }

        notesGrid.style.display = "grid";

        if (emptyState) {
            emptyState.style.display = "none";
        }

        noteList.forEach(note => {
            const card = document.createElement("article");
            card.className = "note-card";

            const title = escapeHTML(note.title || "Untitled Note");
            const content = escapeHTML(note.content || "");
            const category = escapeHTML(note.category || "General");

            const date = note.created_at
                ? new Date(note.created_at).toLocaleDateString()
                : "";

            card.innerHTML = `
                <div class="note-card-top">
                    <span class="note-category">${category}</span>
                    <span class="note-pin">
                        ${note.is_pinned ? "📌 Pinned" : ""}
                    </span>
                </div>

                <h3>${title}</h3>

                <p class="note-preview note-content">
                    ${content.substring(0, 150)}
                    ${content.length > 150 ? "..." : ""}
                </p>

                <div class="note-card-footer">
                    <span>${date}</span>
                    ${note.is_archived ? "<span>Archived</span>" : ""}
                </div>

                <div class="note-actions">
                    <button type="button"
                        class="note-action edit-action"
                        data-action="edit">✏️ Edit</button>

                    <button type="button"
                        class="note-action pin-action"
                        data-action="pin">
                        ${note.is_pinned ? "📌 Unpin" : "📌 Pin"}
                    </button>

                    <button type="button"
                        class="note-action archive-action"
                        data-action="archive">
                        ${note.is_archived ? "↩ Restore" : "📦 Archive"}
                    </button>

                    <button type="button"
                        class="note-action delete-action"
                        data-action="delete">🗑 Delete</button>
                </div>
            `;

            card.addEventListener("click", event => {
                if (event.target.closest(".note-action")) return;
                openEditor(note);
            });

            card.querySelectorAll(".note-action").forEach(button => {
                button.addEventListener("click", event => {
                    event.stopPropagation();

                    const action = button.dataset.action;

                    if (action === "edit") openEditor(note);
                    if (action === "pin") togglePin(note);
                    if (action === "archive") toggleArchive(note);
                    if (action === "delete") deleteNote(note);
                });
            });

            notesGrid.appendChild(card);
        });
    }

    // RESET AI SUMMARY
    function resetAISummary() {
        if (aiSummaryContainer) {
            aiSummaryContainer.style.display = "none";
        }

        if (aiSummaryText) {
            aiSummaryText.textContent = "";
        }

        if (aiSummarizeButton) {
            aiSummarizeButton.disabled = false;
            aiSummarizeButton.textContent = "✨ AI Summarize";
        }
    }

    // SHOW AI SUMMARY
    function showAISummary(summary) {
        if (!summary) {
            resetAISummary();
            return;
        }

        if (aiSummaryText) {
            aiSummaryText.textContent = summary;
        }

        if (aiSummaryContainer) {
            aiSummaryContainer.style.display = "block";
        }
    }

    // OPEN EDITOR
    function openEditor(note = null, showCreator = false) {
        editingNoteId = note ? note.id : null;
        aiCreatorMode = showCreator;

        if (dashboardHome) dashboardHome.style.display = "none";
        if (editorSection) editorSection.style.display = "block";

        titleInput.value = note?.title || "";
        contentInput.value = note?.content || "";
        categoryInput.value = note?.category || "General";

        originalNoteContent = note?.content || "";
        currentAISummary = note?.summary || "";

        resetAISummary();

        if (currentAISummary) {
            showAISummary(currentAISummary);
        }

        if (aiCreatorPanel) {
            aiCreatorPanel.style.display = showCreator ? "block" : "none";
        }

        if (aiGeneratorStatus) {
            aiGeneratorStatus.textContent = "";
            aiGeneratorStatus.className = "ai-generator-status";
        }

        if (aiTopicInput) aiTopicInput.value = "";

        if (exportActions) {
            exportActions.style.display =
                note ? "flex" : "none";
        }

        const editorLabel = document.querySelector(".editor-label");

        if (editorLabel) {
            editorLabel.textContent = note
                ? "Edit note"
                : showCreator
                    ? "AI Note Creator"
                    : "Create a new note";
        }

        saveButton.textContent = note ? "Update Note" : "Save Note";
        saveButton.disabled = false;

        editorSection.scrollIntoView({ behavior: "smooth" });

        setTimeout(() => {
            if (showCreator) {
                aiTopicInput?.focus();
            } else {
                titleInput?.focus();
            }
        }, 200);
    }

    // RESET EDITOR
    function closeEditor() {
        editingNoteId = null;
        currentAISummary = "";
        originalNoteContent = "";
        aiCreatorMode = false;

        if (editorSection) editorSection.style.display = "none";
        if (dashboardHome) dashboardHome.style.display = "block";

        titleInput.value = "";
        contentInput.value = "";
        categoryInput.value = "General";

        if (aiTopicInput) aiTopicInput.value = "";

        if (aiCreatorPanel) aiCreatorPanel.style.display = "none";
        if (exportActions) exportActions.style.display = "none";

        if (aiGeneratorStatus) {
            aiGeneratorStatus.textContent = "";
            aiGeneratorStatus.className = "ai-generator-status";
        }

        resetAISummary();

        const editorLabel = document.querySelector(".editor-label");
        if (editorLabel) editorLabel.textContent = "Create a new note";

        saveButton.textContent = "Save Note";
        saveButton.disabled = false;

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // CONTENT CHANGE
    contentInput.addEventListener("input", () => {
        if (contentInput.value !== originalNoteContent) {
            currentAISummary = "";
            resetAISummary();
        }
    });

    // CREATE BUTTONS
    createNoteButton?.addEventListener("click", () => openEditor());
    emptyCreateButton?.addEventListener("click", () => openEditor());

    // AI CREATOR BUTTON
    sidebarCreateButton?.addEventListener("click", () => {
        openEditor(null, true);
    });

    // BACK / CANCEL
    backButton?.addEventListener("click", closeEditor);
    cancelButton?.addEventListener("click", closeEditor);

    // =========================================
    // AI NOTE CREATOR
    // =========================================

    generateNotesButton?.addEventListener("click", async () => {
        const topic = aiTopicInput?.value.trim();

        if (!topic) {
            alert("Please enter a topic first.");
            aiTopicInput?.focus();
            return;
        }

        generateNotesButton.disabled = true;
        generateNotesButton.textContent = "✨ Generating notes...";

        if (aiGeneratorStatus) {
            aiGeneratorStatus.className = "ai-generator-status";
            aiGeneratorStatus.textContent =
                "AI is preparing your notes. Please wait...";
        }

        try {
            const response = await fetch("/api/ai/generate-notes", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    topic,
                    style: aiStyleInput.value,
                    difficulty: aiLevelInput.value
                })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.error || "AI note generation failed."
                );
            }

            // Accept several possible response formats
            const generatedTitle =
                data.title || data.note_title || topic;

            const generatedContent =
                data.content ||
                data.notes ||
                data.generated_notes ||
                data.text ||
                "";

            if (!generatedContent.trim()) {
                throw new Error("AI returned empty notes.");
            }

            titleInput.value = generatedTitle;
            contentInput.value = generatedContent;
            categoryInput.value = "Study";

            originalNoteContent = "";
            currentAISummary = "";
            resetAISummary();

            if (aiGeneratorStatus) {
                aiGeneratorStatus.className =
                    "ai-generator-status success";

                aiGeneratorStatus.textContent =
                    "Notes generated successfully! You can edit them below before saving.";
            }

            contentInput.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        } catch (error) {
            console.error("AI Note Creator error:", error);

            if (aiGeneratorStatus) {
                aiGeneratorStatus.className =
                    "ai-generator-status error";

                aiGeneratorStatus.textContent =
                    error.message || "Could not generate notes. Please try again.";
            }

        } finally {
            generateNotesButton.disabled = false;
            generateNotesButton.textContent = "✨ Generate Notes";
        }
    });

    // =========================================
    // AI SUMMARIZE
    // =========================================

    aiSummarizeButton?.addEventListener("click", async () => {
        const content = contentInput.value.trim();

        if (!content) {
            alert("Please write or paste your notes first.");
            contentInput.focus();
            return;
        }

        aiSummarizeButton.disabled = true;
        aiSummarizeButton.textContent = "✨ Generating...";

        aiSummaryContainer.style.display = "block";
        aiSummaryText.textContent = "AI is summarizing your notes...";

        try {
            const response = await fetch("/api/ai/summarize", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ content })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || "Summary generation failed.");
            }

            currentAISummary = data.summary;
            showAISummary(currentAISummary);

        } catch (error) {
            console.error("AI summary error:", error);

            aiSummaryText.textContent =
                "Unable to generate summary. Please try again.";

            aiSummaryContainer.style.display = "block";

        } finally {
            aiSummarizeButton.disabled = false;
            aiSummarizeButton.textContent = "✨ AI Summarize";
        }
    });

    // =========================================
    // SAVE / UPDATE NOTE
    // =========================================

    saveButton?.addEventListener("click", async () => {
        const title = titleInput.value.trim() || "Untitled Note";
        const content = contentInput.value.trim();
        const category = categoryInput.value || "General";

        if (!content) {
            alert("Please write something in your note first.");
            contentInput.focus();
            return;
        }

        const wasEditing = Boolean(editingNoteId);

        saveButton.disabled = true;
        saveButton.textContent = wasEditing ? "Updating..." : "Saving...";

        try {
            let result;

            if (wasEditing) {
                result = await supabaseClient
                    .from("notes")
                    .update({
                        title,
                        content,
                        category,
                        summary: currentAISummary
                    })
                    .eq("id", editingNoteId)
                    .eq("user_id", user.id);
            } else {
                result = await supabaseClient
                    .from("notes")
                    .insert([{
                        user_id: user.id,
                        title,
                        content,
                        category,
                        summary: currentAISummary,
                        is_pinned: false,
                        is_archived: false
                    }]);
            }

            if (result.error) throw result.error;

            alert(wasEditing
                ? "Note updated successfully! ✨"
                : "Note saved successfully! 🎉"
            );

            closeEditor();
            await loadNotes();

        } catch (error) {
            console.error("Save error:", error);
            alert("Unable to save note. Please try again.");

            saveButton.disabled = false;
            saveButton.textContent = wasEditing
                ? "Update Note"
                : "Save Note";
        }
    });

    // =========================================
    // PIN / UNPIN
    // =========================================

    async function togglePin(note) {
        try {
            const { error } = await supabaseClient
                .from("notes")
                .update({ is_pinned: !note.is_pinned })
                .eq("id", note.id)
                .eq("user_id", user.id);

            if (error) throw error;
            await loadNotes();

        } catch (error) {
            console.error("Pin error:", error);
            alert("Could not update pin status.");
        }
    }

    // =========================================
    // ARCHIVE / RESTORE
    // =========================================

    async function toggleArchive(note) {
        try {
            const { error } = await supabaseClient
                .from("notes")
                .update({ is_archived: !note.is_archived })
                .eq("id", note.id)
                .eq("user_id", user.id);

            if (error) throw error;
            await loadNotes();

        } catch (error) {
            console.error("Archive error:", error);
            alert("Could not update archive status.");
        }
    }

    // =========================================
    // DELETE NOTE
    // =========================================

    async function deleteNote(note) {
        const confirmed = confirm(
            `Are you sure you want to delete "${note.title || "Untitled Note"}"?`
        );

        if (!confirmed) return;

        try {
            const { error } = await supabaseClient
                .from("notes")
                .delete()
                .eq("id", note.id)
                .eq("user_id", user.id);

            if (error) throw error;

            alert("Note deleted successfully.");
            await loadNotes();

        } catch (error) {
            console.error("Delete error:", error);
            alert("Could not delete note.");
        }
    }

    // =========================================
    // TXT EXPORT
    // =========================================

    function exportTXT() {
        const title = titleInput.value.trim() || "Untitled Note";
        const content = contentInput.value.trim();
        const category = categoryInput.value || "General";

        if (!content) {
            alert("There is no note content to export.");
            return;
        }

        const text = [
            "NoteMaster AI",
            "==============================",
            `Title: ${title}`,
            `Category: ${category}`,
            `Exported: ${new Date().toLocaleString()}`,
            "",
            "NOTE CONTENT",
            "==============================",
            content,
            "",
            currentAISummary ? "AI SUMMARY" : "",
            currentAISummary || ""
        ].filter(Boolean).join("\n");

        const blob = new Blob([text], {
            type: "text/plain;charset=utf-8"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = safeFilename(title) + ".txt";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    }

    // =========================================
    // PDF EXPORT
    // =========================================

    function exportPDF() {
        const title = titleInput.value.trim() || "Untitled Note";
        const content = contentInput.value.trim();
        const category = categoryInput.value || "General";

        if (!content) {
            alert("There is no note content to export.");
            return;
        }

        if (!window.jspdf?.jsPDF) {
            alert("PDF library is not loaded. Refresh and try again.");
            return;
        }

        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF();

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const margin = 20;
        const usableWidth = pageWidth - margin * 2;

        let y = 22;

        // Title
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(20);

        const titleLines = pdf.splitTextToSize(title, usableWidth);
        pdf.text(titleLines, margin, y);

        y += titleLines.length * 9 + 5;

        // Category/date
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);

        pdf.text("Category: " + category, margin, y);
        y += 6;

        pdf.text(
            "Exported: " + new Date().toLocaleDateString(),
            margin,
            y
        );

        y += 10;

        // Divider
        pdf.setDrawColor(210, 205, 225);
        pdf.line(margin, y, pageWidth - margin, y);
        y += 10;

        // Content
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(11);

        const contentLines = pdf.splitTextToSize(content, usableWidth);

        contentLines.forEach(line => {
            if (y > pageHeight - margin) {
                pdf.addPage();
                y = margin;
            }

            pdf.text(line, margin, y);
            y += 6;
        });

        // Summary
        if (currentAISummary) {
            y += 8;

            if (y > pageHeight - margin - 15) {
                pdf.addPage();
                y = margin;
            }

            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(14);
            pdf.text("AI Summary", margin, y);
            y += 8;

            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(11);

            const summaryLines = pdf.splitTextToSize(
                currentAISummary,
                usableWidth
            );

            summaryLines.forEach(line => {
                if (y > pageHeight - margin) {
                    pdf.addPage();
                    y = margin;
                }

                pdf.text(line, margin, y);
                y += 6;
            });
        }

        pdf.save(safeFilename(title) + ".pdf");
    }

    exportTxtButton?.addEventListener("click", exportTXT);
    exportPdfButton?.addEventListener("click", exportPDF);

    // =========================================
    // NAVIGATION / FILTERS
    // =========================================

    function setFilter(filter, activeSidebarId = null) {
        currentFilter = filter;

        filterButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === filter
            );
        });

        sidebarLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.id === activeSidebarId
            );
        });

        applyFilters();
    }

    // Dashboard
    document.getElementById("dashboardNavBtn")?.addEventListener("click", () => {
        setFilter("all", "dashboardNavBtn");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // All notes
    document.getElementById("allNotesNavBtn")?.addEventListener("click", () => {
        setFilter("all", "allNotesNavBtn");

        document.getElementById("notesSection")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    // Favorites and archived
    sidebarLinks.forEach(link => {
        if (
            link.id === "dashboardNavBtn" ||
            link.id === "allNotesNavBtn"
        ) return;

        link.addEventListener("click", () => {
            setFilter(link.dataset.filter, link.id);

            document.getElementById("notesSection")?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });

    // Filter tabs
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            setFilter(button.dataset.filter);
        });
    });

    // SEARCH
    searchInput?.addEventListener("input", applyFilters);

    // EXPLORE AI
    document.getElementById("exploreAIButton")?.addEventListener("click", () => {
        openEditor(null, true);
    });

    // LOGOUT
    document.getElementById("logoutBtn")?.addEventListener("click", async () => {
        const confirmed = confirm("Are you sure you want to logout?");
        if (!confirmed) return;

        const { error } = await supabaseClient.auth.signOut();

        if (error) {
            console.error(error);
            alert("Logout failed.");
        } else {
            window.location.href = "/static/login.html";
        }
    });

    // INITIAL LOAD
    await loadNotes();

    console.log("NoteMaster AI dashboard ready!");
});