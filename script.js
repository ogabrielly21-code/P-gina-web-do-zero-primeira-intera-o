<button id="btn-tema" aria-label="Alternar tema claro e escuro">
        <span class="icone-lua">🌙</span>
        <span class="icone-sol">☀️</span>
    </button>
        const botoesCurtir = document.querySelectorAll("article button");
       
        botoesCurtir.forEach(function(botao) {
            let curtiu = false;
           
            botao.addEventListener("click", function() {
                let texto = botao.querySelector("span");
               
                if (!curtiu) {
                    texto.textContent = parseInt(texto.textContent) + 1;
                    curtiu = true;
                } else {  
                    texto.textContent = parseInt(texto.textContent) - 1;
                    curtiu = false;
                }
            });
        });

        const btnTema = document.getElementById("btn-tema");

        if (localStorage.getItem("tema") === "dark") {
            document.body.classList.add("dark-mode");
        }

        btnTema.addEventListener("click", function() {
            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("tema", "dark");
            } else {
                localStorage.setItem("tema", "light");
            }
        });