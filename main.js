// ============================
// 🌍 Productos con nombres en 4 idiomas
// ============================
const productos = [
  {
    id: 1,
    nombre: { es: "Base Líquida HD", en: "HD Liquid Foundation", fr: "Fond de Teint Liquide HD", zh: "高清液体粉底" },
    precio: 45000,
    categoria: "Base",
    imagen: "https://blushbar.vtexassets.com/arquivos/ids/217833-1200-1200?v=638774122922100000&width=1200&height=1200&aspect=true"
  },
  {
    id: 2,
    nombre: { es: "Polvo Compacto Mate", en: "Matte Compact Powder", fr: "Poudre Compacte Mate", zh: "哑光粉饼" },
    precio: 38000,
    categoria: "Base",
    imagen: "https://blushbar.vtexassets.com/arquivos/ids/206371-1200-1200?v=638598793490000000&width=1200&height=1200&aspect=true"
  },
  {
    id: 3,
    nombre: { es: "Labial Rosa Suave", en: "Soft Pink Lipstick", fr: "Rouge à Lèvres Rose Doux", zh: "柔粉色口红" },
    precio: 25000,
    categoria: "Labios",
    imagen: "https://blushbar.vtexassets.com/arquivos/ids/222506-1200-1200?v=638918249129000000&width=1200&height=1200&aspect=true"
  },
  {
    id: 4,
    nombre: { es: "Brillo Labial Glam", en: "Glam Lip Gloss", fr: "Brillant à Lèvres Glamour", zh: "魅力唇彩" },
    precio: 22000,
    categoria: "Labios",
    imagen: "https://blushbar.vtexassets.com/arquivos/ids/221637-1200-1200?v=638889801554470000&width=1200&height=1200&aspect=true"
  },
  {
    id: 5,
    nombre: { es: "Paleta Sombras Pure Color", en: "Pure Color Eyeshadow Palette", fr: "Palette d'Ombres Pure Color", zh: "纯色眼影盘" },
    precio: 65000,
    categoria: "Ojos",
    imagen: "https://blushbar.vtexassets.com/arquivos/ids/197255-1200-1200?v=638122619722770000&width=1200&height=1200&aspect=true"
  },
  {
    id: 6,
    nombre: { es: "Delineador Líquido Aubergine", en: "Aubergine Liquid Eyeliner", fr: "Eyeliner Liquide Aubergine", zh: "茄紫色液体眼线笔" },
    precio: 30000,
    categoria: "Ojos",
    imagen: "https://blushbar.vtexassets.com/arquivos/ids/209177-1200-1200?v=638642715331530000&width=1200&height=1200&aspect=true"
  },
  {
    id: 7,
    nombre: { es: "Rímel Volumen Extremo", en: "Extreme Volume Mascara", fr: "Mascara Volume Extrême", zh: "极致浓密睫毛膏" },
    precio: 40000,
    categoria: "Ojos",
    imagen: "https://blushbar.vtexassets.com/arquivos/ids/200501-1200-1200?v=638255633958230000&width=1200&height=1200&aspect=true"
  }
];

// ============================
// 🌐 Traducciones globales
// ============================
const traducciones = {
  es: { titulo: "💄 Belleza Total -  Paula García Perilla", slogan: "Resalta tu belleza con productos profesionales", explorar: "✨ Explorar Productos", filtro: "Filtrar por categoría:", agregar: "Agregar al carrito", vaciar: "🧼 Vaciar Carrito", finalizar: "✅ Finalizar Compra", total: "Total", carrito: "🧾 Carrito de Compras", confirmVaciar: "¿Deseas vaciar el carrito?", alertVacio: "🛒 El carrito está vacío. Agrega productos primero.", alertCompra: "🎉 ¡Gracias por tu compra! En breve recibirás tu confirmación." },
  en: { titulo: "💄 Total Beauty -  Paula García Perilla", slogan: "Enhance your beauty with professional products", explorar: "✨ Browse Products", filtro: "Filter by category:", agregar: "Add to cart", vaciar: "🧼 Empty Cart", finalizar: "✅ Checkout", total: "Total", carrito: "🧾 Shopping Cart", confirmVaciar: "Are you sure you want to empty the cart?", alertVacio: "🛒 Your cart is empty. Add some products first.", alertCompra: "🎉 Thank you for your purchase! You’ll receive a confirmation soon." },
  fr: { titulo: "💄 Beauté Totale -  Paula García Perilla", slogan: "Mettez en valeur votre beauté avec des produits professionnels", explorar: "✨ Découvrir les Produits", filtro: "Filtrer par catégorie :", agregar: "Ajouter au panier", vaciar: "🧼 Vider le Panier", finalizar: "✅ Finaliser l'achat", total: "Total", carrito: "🧾 Panier", confirmVaciar: "Voulez-vous vraiment vider le panier ?", alertVacio: "🛒 Le panier est vide. Ajoutez des produits d'abord.", alertCompra: "🎉 Merci pour votre achat ! Vous recevrez bientôt une confirmation." },
  zh: { titulo: "💄 美丽总汇 -  Paula García Perilla", slogan: "用专业产品展现你的美丽", explorar: "✨ 浏览产品", filtro: "按类别筛选：", agregar: "加入购物车", vaciar: "🧼 清空购物车", finalizar: "✅ 结账", total: "总计", carrito: "🧾 购物车", confirmVaciar: "确定要清空购物车吗？", alertVacio: "🛒 购物车为空，请先添加商品。", alertCompra: "🎉 感谢您的购买！确认邮件即将发送。" }
};

const carrito = [];
const contenedorProductos = document.getElementById("productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total");
const cantidadCarrito = document.getElementById("cantidad-carrito");
const filtro = document.getElementById("categoria");
const finalizarBtn = document.getElementById("finalizar");
const vaciarBtn = document.getElementById("btnVaciar");
const idiomaSelect = document.getElementById("idiomaSelect");
const explorarBtn = document.getElementById("explorar-btn");

let idiomaActual = localStorage.getItem("idioma") || "es";

// ============================
// 🔄 Cambio de idioma
// ============================
function cambiarIdioma(id) {
  idiomaActual = id;
  const t = traducciones[id];
  document.title = t.titulo;
  document.getElementById("titulo").textContent = t.titulo;
  document.getElementById("slogan").textContent = t.slogan;
  document.getElementById("lblCategoria").textContent = t.filtro;
  document.getElementById("tituloCarrito").textContent = `${t.carrito} (${cantidadCarrito.textContent})`;
  vaciarBtn.textContent = t.vaciar;
  finalizarBtn.textContent = t.finalizar;
  document.getElementById("textoTotal").firstChild.textContent = `${t.total}: `;
  explorarBtn.textContent = t.explorar;
  localStorage.setItem("idioma", id);
  mostrarProductos();
}

idiomaSelect.value = idiomaActual;
idiomaSelect.addEventListener("change", e => cambiarIdioma(e.target.value));

// ============================
// 🛍️ Render de productos
// ============================
function mostrarProductos(lista = productos) {
  contenedorProductos.innerHTML = "";
  lista.forEach(prod => {
    const nombre = prod.nombre[idiomaActual] || prod.nombre.es;
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      <img src="${prod.imagen}" alt="${nombre}">
      <h3>${nombre}</h3>
      <p>${traducciones[idiomaActual].total}: $${prod.precio.toLocaleString("es-CO")}</p>
      <button onclick="agregarAlCarrito(${prod.id})">${traducciones[idiomaActual].agregar}</button>
    `;
    contenedorProductos.appendChild(div);
  });
}

filtro.addEventListener("change", () => {
  const seleccion = filtro.value;
  if (seleccion === "todos") mostrarProductos(productos);
  else mostrarProductos(productos.filter(p => p.categoria === seleccion));
});
// ============================
// 🛍️ Mini ícono de carrito con scroll
// ============================
const miniCart = document.getElementById("cart-icon");
const contadorMini = document.getElementById("contador-mini");

// Actualizar contador mini junto con el carrito grande
const originalActualizarCarrito = actualizarCarrito;
actualizarCarrito = function() {
  originalActualizarCarrito();
  contadorMini.textContent = cantidadCarrito.textContent;
};

// Scroll hacia el carrito al hacer clic
miniCart.addEventListener("click", () => {
  document.querySelector(".carrito").scrollIntoView({ behavior: "smooth" });
});

// ============================
// 🧮 Carrito
// ============================
function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  const existente = carrito.find(p => p.id === id);
  if (existente) existente.cantidad++;
  else carrito.push({ ...producto, cantidad: 1 });
  actualizarCarrito();

  // 💥 Animación visual al agregar
  const carritoDiv = document.querySelector(".carrito");
  carritoDiv.classList.add("agregado");
  setTimeout(() => carritoDiv.classList.remove("agregado"), 400);
}


function actualizarCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;
  let totalItems = 0;

  carrito.forEach(item => {
    const nombre = item.nombre[idiomaActual] || item.nombre.es;
    const li = document.createElement("li");
    li.textContent = `${nombre} x${item.cantidad} - $${(item.precio * item.cantidad).toLocaleString("es-CO")}`;
    listaCarrito.appendChild(li);
    total += item.precio * item.cantidad;
    totalItems += item.cantidad;
  });

  totalCarrito.textContent = `$${total.toLocaleString("es-CO")}`;
  cantidadCarrito.textContent = totalItems;
  document.getElementById("tituloCarrito").textContent = `${traducciones[idiomaActual].carrito} (${totalItems})`;
}

vaciarBtn.addEventListener("click", () => {
  if (confirm(traducciones[idiomaActual].confirmVaciar)) {
    carrito.length = 0;
    actualizarCarrito();
  }
});

finalizarBtn.addEventListener("click", () => {
  if (carrito.length === 0) {
    alert(traducciones[idiomaActual].alertVacio);
    return;
  }
  alert(traducciones[idiomaActual].alertCompra);
  carrito.length = 0;
  actualizarCarrito();
});

// ======= Scroll del botón “Explorar” =======
explorarBtn.addEventListener("click", () => {
  document.getElementById("productos").scrollIntoView({ behavior: "smooth" });
});

mostrarProductos();
