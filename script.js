const audio = document.querySelector("#bgMusic");





$("#lessgoooo").on("click", function () {
    audio.play()
    $("#partA").hide()
    $("#partB").show()
});

$("#checkButton").click(function () {
    if ($("#pokemonInput").val() === "alakazam") {
        $("#partB").hide()
        $("#partC").show()
    } else {
        alert("Incorrect!");
    }
});

