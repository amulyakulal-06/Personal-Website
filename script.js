
$(document).ready(function() {

    // Show More button functionality
    $("#showMore").click(function() {

        $("#extraInfo").slideToggle(500);

        if ($(this).text() === "Show More") {
            $(this).text("Show Less");
        } else {
            $(this).text("Show More");
        }

    });

});
