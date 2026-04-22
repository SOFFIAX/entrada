let country = "El salvador";

let result = document.getElementById("result");

if (country === "guatemala") {
    result.textContent = "The typical food from Guatemala is: los tamales";

} else if (country === "El salvador") {
    result.textContent = "The typical food from El Salvador is: las pupusas";

} else if (country === "honduras") {
    result.textContent = "The typical food from Honduras is: pollo chuco";

} else if (country === "costa rica") {
    result.textContent = "The typical food from Costa Rica is: rondon";

} else if (country === "nicaragua") {
    result.textContent = "The typical food from Nicaragua is: indio viejo";

} else {
    result.textContent = "That country is not in the list" ;
}