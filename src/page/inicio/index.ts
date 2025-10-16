export function initInicio() {
  const div = document.createElement("div");
  div.className = "init-page";
  div.innerHTML = `
        <header class="header contenedor">
            <div class="header__logo">
                <img src="/img/logo.svg" alt="logo delivery app">
            </div>

            <nav class="navegacion">
                <a href="#" class="navegacion__link">Iniciar Sesión</a>
                <a href="#" class="navegacion__link">Crear Cuenta</a>
                <a href="#" class="navegacion__link navegacion__link--registrar">Registrar Restaurante</a>
            </nav>
        </header>

        <section class="contenedor testimoniales">
            <h2 class="testimoniales__heading">Testimoniales</h2>

        <div class="testimoniales__grid">
            <div class="testimonial">
                <header class="testimonial__header">
                    <div class="testimonial__imagen">
                        <img src="/img/testimonial1.jpg" alt="imagen testimonial">
                    </div>
                    <div class="testimonial__informacion">
                        <p class="testimonial__autor">Juan Perez</p>
                        <img class="testimonial__calificacion" src="/img/estrellas.png" alt="calificación de 5 estrellas">
                    </div>
                </header>
                <blockquote class="testimonial__texto">
                    Un excelente servicio, muy rapido y los repartidores son muy amables. siempre con la comida caliente ¡Recomendado!
                </blockquote>
            </div> <div class="testimonial">
                <header class="testimonial__header">
                    <div class="testimonial__imagen">
                        <img src="/img/testimonial2.jpg" alt="imagen testimonial">
                    </div>
                    <div class="testimonial__informacion">
                        <p class="testimonial__autor">Maria Lopez</p>
                        <img class="testimonial__calificacion" src="/img/estrellas.png" alt="calificación de 5 estrellas">
                    </div>
                </header>
                <blockquote class="testimonial__texto">
                    La comida llegó caliente y a tiempo. ¡Mi app favorita!
                </blockquote>
            </div> <div class="testimonial">
                <header class="testimonial__header">
                    <div class="testimonial__imagen">
                        <img src="/img/testimonial3.jpg" alt="imagen testimonial">
                    </div>
                    <div class="testimonial__informacion">
                        <p class="testimonial__autor">Pedro Garcia</p>
                        <img class="testimonial__calificacion" src="/img/estrellas.png" alt="calificación de 5 estrellas">
                    </div>
                </header>
                <blockquote class="testimonial__texto">
                    Gran variedad de restaurantes y la interfaz es muy fácil de usar. El personal muy amigable. ¡Me encanta!
                </blockquote>
            </div> <div class="testimonial">
                <header class="testimonial__header">
                    <div class="testimonial__imagen">
                        <img src="/img/testimonial4.jpg" alt="imagen testimonial">
                    </div>
                    <div class="testimonial__informacion">
                        <p class="testimonial__autor">Carla Lopez</p>
                        <img class="testimonial__calificacion" src="/img/estrellas.png" alt="calificación de 5 estrellas">
                    </div>
                </header>
                <blockquote class="testimonial__texto">
                    Excelente atención al cliente cuando tuve un problema con mi pedido. 
                </blockquote>
            </div> <div class="testimonial">
                <header class="testimonial__header">
                    <div class="testimonial__imagen">
                        <img src="/img/testimonial5.jpg" alt="imagen testimonial">
                    </div>
                    <div class="testimonial__informacion">
                        <p class="testimonial__autor">Sofia Rodriguez</p>
                        <img class="testimonial__calificacion" src="/img/estrellas.png" alt="calificación de 5 estrellas">
                    </div>
                </header>
                <blockquote class="testimonial__texto">
                    ¡La mejor app de delivery! Siempre encuentro lo que busco.
                </blockquote>
                </div>
    </section>

        <main class="favoritos">
            <h2 class="favoritos__heading">Restaurantes Favoritos</h2>

            <div class="favoritos__grid contenedor">
                <div class="favorito">
                    <div class="favorito__grid">
                        <div class="favorito__imagen">
                            <img src="/img/logo_ensaladas.png" alt="logo restaurante">
                        </div>
                        <div class="favorito__contenido">
                            <img src="/img/estrellas.png" alt="calificacion restaruante">
                            <h3 class="favorito__nombre">Green Ensaladas</h3>
                            <p class="favorito__descripcion">Descubrí un local en el centro que prepara unas ensaladas gourmet increíbles con ingredientes de estación.</p>
                        </div>
                    </div>
                </div> <!--favorito-->
                <div class="favorito">
                    <div class="favorito__grid">
                        <div class="favorito__imagen">
                            <img src="/img/logo_ensaladas.png" alt="logo restaurante">
                        </div>
                        <div class="favorito__contenido">
                            <img src="/img/estrellas.png" alt="calificacion restaruante">
                            <h3 class="favorito__nombre">Green Ensaladas</h3>
                            <p class="favorito__descripcion">Descubrí un local en el centro que prepara unas ensaladas gourmet increíbles con ingredientes de estación.</p>
                        </div>
                    </div>
                </div> <!--favorito-->
                <div class="favorito">
                    <div class="favorito__grid">
                        <div class="favorito__imagen">
                            <img src="/img/logo_ensaladas.png" alt="logo restaurante">
                        </div>
                        <div class="favorito__contenido">
                            <img src="/img/estrellas.png" alt="calificacion restaruante">
                            <h3 class="favorito__nombre">Green Ensaladas</h3>
                            <p class="favorito__descripcion">Descubrí un local en el centro que prepara unas ensaladas gourmet increíbles con ingredientes de estación.</p>
                        </div>
                    </div>
                </div> <!--favorito-->
                <div class="favorito">
                    <div class="favorito__grid">
                        <div class="favorito__imagen">
                            <img src="/img/logo_ensaladas.png" alt="logo restaurante">
                        </div>
                        <div class="favorito__contenido">
                            <img src="/img/estrellas.png" alt="calificacion restaruante">
                            <h3 class="favorito__nombre">Green Ensaladas</h3>
                            <p class="favorito__descripcion">Descubrí un local en el centro que prepara unas ensaladas gourmet increíbles con ingredientes de estación.</p>
                        </div>
                    </div>
                </div> <!--favorito-->
                <div class="favorito">
                    <div class="favorito__grid">
                        <div class="favorito__imagen">
                            <img src="/img/logo_ensaladas.png" alt="logo restaurante">
                        </div>
                        <div class="favorito__contenido">
                            <img src="/img/estrellas.png" alt="calificacion restaruante">
                            <h3 class="favorito__nombre">Green Ensaladas</h3>
                            <p class="favorito__descripcion">Descubrí un local en el centro que prepara unas ensaladas gourmet increíbles con ingredientes de estación.</p>
                        </div>
                    </div>
                </div> <!--favorito-->
                <div class="favorito">
                    <div class="favorito__grid">
                        <div class="favorito__imagen">
                            <img src="/img/logo_ensaladas.png" alt="logo restaurante">
                        </div>
                        <div class="favorito__contenido">
                            <img src="/img/estrellas.png" alt="calificacion restaruante">
                            <h3 class="favorito__nombre">Green Ensaladas</h3>
                            <p class="favorito__descripcion">Descubrí un local en el centro que prepara unas ensaladas gourmet increíbles con ingredientes de estación.</p>
                        </div>
                    </div>
                </div> <!--favorito-->
                <div class="favorito">
                    <div class="favorito__grid">
                        <div class="favorito__imagen">
                            <img src="/img/logo_ensaladas.png" alt="logo restaurante">
                        </div>
                        <div class="favorito__contenido">
                            <img src="/img/estrellas.png" alt="calificacion restaruante">
                            <h3 class="favorito__nombre">Green Ensaladas</h3>
                            <p class="favorito__descripcion">Descubrí un local en el centro que prepara unas ensaladas gourmet increíbles con ingredientes de estación.</p>
                        </div>
                    </div>
                </div> <!--favorito-->
                <div class="favorito">
                    <div class="favorito__grid">
                        <div class="favorito__imagen">
                            <img src="/img/logo_ensaladas.png" alt="logo restaurante">
                        </div>
                        <div class="favorito__contenido">
                            <img src="/img/estrellas.png" alt="calificacion restaruante">
                            <h3 class="favorito__nombre">Green Ensaladas</h3>
                            <p class="favorito__descripcion">Descubrí un local en el centro que prepara unas ensaladas gourmet increíbles con ingredientes de estación.</p>
                        </div>
                    </div>
                </div> <!--favorito-->
                <div class="favorito">
                    <div class="favorito__grid">
                        <div class="favorito__imagen">
                            <img src="/img/logo_ensaladas.png" alt="logo restaurante">
                        </div>
                        <div class="favorito__contenido">
                            <img src="/img/estrellas.png" alt="calificacion restaruante">
                            <h3 class="favorito__nombre">Green Ensaladas</h3>
                            <p class="favorito__descripcion">Descubrí un local en el centro que prepara unas ensaladas gourmet increíbles con ingredientes de estación.</p>
                        </div>
                    </div>
                </div> <!--favorito-->
                <div class="favorito">
                    <div class="favorito__grid">
                        <div class="favorito__imagen">
                            <img src="/img/logo_ensaladas.png" alt="logo restaurante">
                        </div>
                        <div class="favorito__contenido">
                            <img src="/img/estrellas.png" alt="calificacion restaruante">
                            <h3 class="favorito__nombre">Green Ensaladas</h3>
                            <p class="favorito__descripcion">Descubrí un local en el centro que prepara unas ensaladas gourmet increíbles con ingredientes de estación.</p>
                        </div>
                    </div>
                </div> <!--favorito-->
                
            </div>
        </main>

        <section class="repartidores">
            <h2 class="repartidores__heading">¿Te gustaría ser un repartidor?</h2>
            <div class="repartidores__grid contenedor">
                <div class="repartidores__imagen">
                    <img src="/img/repartidor.jpg" alt="imagen repartidor">
                </div>
                <div class="repartidores__contenido">
                    <p class="repartidores__texto">Únete a nuestro equipo de repartidores y disfruta de la flexibilidad de horarios, buen pago y la oportunidad de conocer gente nueva todos los días.</p>
                    <p class="repartidores__texto">¡Regístrate hoy y comienza a ganar dinero entregando sonrisas!</p>

                    <a href="#" class="repartidores__enlace">Quiero ser repartidor</a>
                </div>
            </div>
        </section>

        <section class="descargar">
            <div class="descargar__grid contenedor">
                <div class="descargar__imagen">
                    <img src="/img/app.png" alt="imagen app">
                </div>
                <div class="tiendas">
                    <h3 class="tiendas__heading">Descarga la app</h3>
                    <p class="tiendas__texto">Disponible en tu tienda favorita</p>

                    <div class="tiendas__grid">
                        <!-- Correcto: La imagen va DENTRO del enlace -->
                        <a href="#" class="tiendas__enlace">
                            <img src="/img/tienda-apple.svg" alt="Descargar en la App Store">
                        </a>

                        <!-- Correcto: La imagen va DENTRO del enlace -->
                        <a href="#" class="tiendas__enlace">
                            <img src="/img/tienda-android.svg" alt="Descargar en Google Play">
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <footer class="footer">
            <div class="footer__grid contenedor">
                <div class="footer__widget">
                    <h3 class="footer__heading">Nosotros</h3>
                    <p class="footer__texto">lorem ipsum dolor sit amet consectetur adipiscing elit sit amet consectetur adipiscing elit</p>
                </div>
                <div class="footer__widget">
                    <h3 class="footer__heading">Navegacion</h3>
                    <nav class="footer__nav">
                        <a href="#" class="footer__link">Enlace 1</a>
                        <a href="#" class="footer__link">Enlace 2</a>
                        <a href="#" class="footer__link">Enlace 3</a>
                        <a href="#" class="footer__link">Enlace 4</a>
                        <a href="#" class="footer__link">Enlace 5</a>
                        <a href="#" class="footer__link">Enlace 6</a>
                    </nav>
                </div>
                <div class="footer__widget">
                    <h3 class="footer__heading">Contacto</h3>
                    <p class="footer__texto">lorem ipsum dolor sit amet consectetur adipiscing elit sit amet consectetur adipiscing elit</p>
                </div>
            </div>
            <p class="footer__copyright">Todos los derechos reservados 2024 &copy;</p>
        </footer>
    `;

  return div;
}
