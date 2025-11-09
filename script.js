function toggleQuestion(id) {
    // Hide all sections first
    var allSections = document.querySelectorAll("div[id]");
    allSections.forEach(function(section) {
        if (section.id !== id) {
            section.style.display = "none";
        }
    });

    // Toggle the selected one
    var section = document.getElementById(id);
    if (section.style.display === "none") {
        section.style.display = "block";
    } else {
        section.style.display = "none";
    }
}
