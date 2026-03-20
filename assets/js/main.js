$(function () {
  console.log("cargo Jquery");
  const colorTexto = "text-primary";

  // cambiar color
  $("#btn-cambiar-color").click(function () {
    $("#lista").toggleClass(colorTexto);
    $(".list-group-item").toggleClass(colorTexto);
  });

  // ocultar/mostrar lista
  $("#btn-mostrar-lista").click(function () {
    $("#lista").toggle();

    // if ($("#lista").is(":hidden"))
    if ($("#lista").css("display") === "none") {
      $(this).text("Mostrar lista");
    } else {
      $(this).text("Ocultar lista");
    }
  });

  // agregar un elemento
  $("#btn-agregar-elemento").click(function () {
    const cantidad = $("#lista").children().length;

    if ($("#lista").hasClass(colorTexto)) {
      $("#lista").append(
        "<li class='list-group-item " +
          colorTexto +
          "'>Elemento " +
          (cantidad + 1) +
          "</li>",
      );
    } else {
      $("#lista").append(
        "<li class='list-group-item'>Elemento " + (cantidad + 1) + "</li>",
      );
    }
  });
});

// Popover Bootstrap
const popoverTriggerList = document.querySelectorAll(
  '[data-bs-toggle="popover"]',
);
const popoverList = [...popoverTriggerList].map(
  (popoverTriggerEl) => new bootstrap.Popover(popoverTriggerEl),
);
