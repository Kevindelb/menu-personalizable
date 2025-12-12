class Menu {

    constructor(id, containerId, submenu = [], modo = "" , modoclick = "link") {
        this.id = id;
        this.containerId = containerId;
        this.submenu = submenu;
        this.modo = modo;

        this.categoryTextColor = "";
        this.subTextColor = "";

        this.modoclick = modoclick;

    }

    tipoMenu() {
        if (this.modo === "horizontal") {
            return "style='display: flex; flex-direction: row;'";
        } else if (this.modo === "vertical") {
            return "style='display: flex; flex-direction: column;'";
        } else {
            return "style='display: flex; flex-direction: column;'";
        }
    }

    render() {
        let tipoMenu = this.tipoMenu();
        let categoryStyle = `style='color:${this.categoryTextColor}; '`;
        let subStyle = `style='color:${this.subTextColor}; '`;

        let html = "<ul " + tipoMenu + ">";

        this.submenu.forEach(sub => {

            html += "<li " + categoryStyle + ">" + sub.titulo;
            html += "<ul>";

            sub.link.forEach(lnk => {

                if (this.modoclick === "evento") {
                    // modo evento se le añade clase "menu-evento"  y datos
                    html += "<li " + subStyle + "><a href='#' class='menu-evento' data-titulo='" + lnk.titulo + "' data-url='" + lnk.url + "' style='color:" + this.subTextColor + "'>" + lnk.titulo + "</a></li>";
                                } else {
                    // Modo link funcionamiento normal
                    html += "<li " + subStyle + "><a href='" + lnk.url + "' style='color:" + this.subTextColor + "'>" + lnk.titulo + "</a></li>";                }
        });

            html += "</ul></li>";
        });

        html += "</ul>";

        $("#" + this.containerId).html(html);

         if (this.modoclick === "evento") {
            this.configurarEventos();
    }
        $("#" + this.containerId + " li").click(function (event) {
            event.stopPropagation();
            $(this).children("ul").toggle();
        });
        $("#" + this.containerId + " li ul").hide();
    }

    
    configurarEventos() {
        let containerId = this.containerId;
        
        // seleccion a todos los elementos con la clase menu evento pero que tengan la etiqueta "a"
        $("#" + containerId + " a.menu-evento").click(function(event) {
            // bloquear el modo link (de urls)
            event.preventDefault();
            event.stopPropagation();
            
            // Obtengo la informacion que le puse anteriormente al crearlo
            let titulo = $(this).data("titulo");
            let url = $(this).data("url");
            
    
            let menuClickEvent = new CustomEvent("menu_click", {
                detail: {titulo: titulo,url: url}
            });
            
            // Lanzo el evento
            document.dispatchEvent(menuClickEvent);
        });
    }


    addsubmenu(submenu) {
        this.submenu.push(submenu);
    }

    // es como un render pero para json mas practico
    UsarJSON(jsonData) {
        // Limpiamos submenus
        this.submenu = [];
        
        jsonData.categorias.forEach(cat => {
            let submenu = new SubMenu(cat.titulo);
            

            cat.links.forEach(link => {
                submenu.addlink(new Link(link.titulo, link.url));
            });
            
            this.addsubmenu(submenu);
        });
    }
}



class SubMenu {
    constructor(titulo, link = []) {
        this.titulo = titulo;
        this.link = link;
    }

    addlink(link) {
        this.link.push(link);
    }
}


class Link {
    constructor(titulo, url) {
        this.titulo = titulo;
        this.url = url;
    }
}



$(document).ready(function () {
    //menu1
    let submenu1 = new SubMenu("Primer submenu");
    submenu1.addlink(new Link("Home", "google.com"));
    submenu1.addlink(new Link("About", "google.com"));

    let submenu2 = new SubMenu("Segundo submenu");
    submenu2.addlink(new Link("Services", "google.com"));
    submenu2.addlink(new Link("Contact", "google.com"));

    let submenu3 = new SubMenu("Tercer submenu");
    submenu3.addlink(new Link("Blog", "google.com"));
    submenu3.addlink(new Link("Careers", "google.com"));


    let menu = new Menu("menu1", "menuContainer", [], "vertical" , "link");
    menu.addsubmenu(submenu1);
    menu.addsubmenu(submenu2);
    menu.addsubmenu(submenu3);

    
    menu.categoryTextColor = "lightblue";
    menu.subTextColor = "brown";
    menu.render();

    // menu 2
    let submenuA = new SubMenu("Menu A");
    submenuA.addlink(new Link("Item A1", "google.com"));
    submenuA.addlink(new Link("Item A2", "google.com"));

    let submenuB = new SubMenu("Menu B");
    submenuB.addlink(new Link("Item B1", "google.com"));
    submenuB.addlink(new Link("Item B2", "google.com"));

    let submenuC = new SubMenu("Menu C");
    submenuC.addlink(new Link("Item C1", "google.com"));
    submenuC.addlink(new Link("Item C2", "google.com"));

    let menu2 = new Menu("menu2", "menuContainer2", [], "horizontal" , "evento");
    menu2.addsubmenu(submenuA);
    menu2.addsubmenu(submenuB);
    menu2.addsubmenu(submenuC);

    menu2.categoryTextColor = "red";
    menu2.subTextColor = "black";


    menu2.render();

    //menu 3
    let menuJSON = {
        "categorias": [
            {
                "titulo": "Menu D",
                "links": [
                    { "titulo": "Item B1", "url": "google.com" },
                    { "titulo": "Item B2", "url": "google.com" }
                ]
            },
            {
                "titulo": "Menu B",
                "links": [
                    { "titulo": "Item B1", "url": "google.com" },
                    { "titulo": "Item B2", "url": "google.com" }
                ]
            },
            {
                "titulo": "Menu C",
                "links": [
                    { "titulo": "Item C1", "url": "google.com" },
                    { "titulo": "Item C2", "url": "google.com" }
                ]
            }
        ]
    };

    let menu3 = new Menu("menu3", "menuContainer3", [], "horizontal", "link");
    menu3.UsarJSON(menuJSON);
    menu3.render();


     // Event listener para capturar el evento personalizado menu_click
    document.addEventListener("menu_click", function(e) {    
        alert("Has clicado en: " + e.detail.titulo );
        window.location.href = e.url;
    });

});

