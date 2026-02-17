const estiloGeneral = document.createElement("style")
estiloGeneral.textContent = `
    body{
        font-family: Arial, sans-serif;
        background:#f2f2f2;
        display:grid;
        grid-template-columns: repeat(2, 280px);
        gap:20px;
        justify-content:center;
        padding:40px;
    }

    .card{
        padding:20px;
        border-radius:12px;
        text-align:center;
        box-shadow:0 4px 8px rgba(0,0,0,0.1);
        transition:0.3s;
    }

    .card:hover{
        transform:scale(1.05);
    }

    h3{
        margin:0;
        font-size:20px;
    }

    p{
        font-size:13px;
        margin:5px 0 10px 0;
    }

    button, input, select{
        padding:6px;
        border-radius:6px;
        border:1px solid #ccc;
    }
`
document.head.appendChild(estiloGeneral)

//1
class EventoClick extends HTMLElement{
    connectedCallback(){
        this.innerHTML = `
        <div class="card" style="background:#a8dadc">
            <h3>EVENTO AQUÍ</h3>
            <p>Click event</p>
            <button>Presionar</button>
        </div>
        `
        this.querySelector("button").onclick = ()=>{
            alert("Hiciste click")
        }
    }
}
customElements.define("evento-click", EventoClick)

//2
class EventoDblClick extends HTMLElement{
    connectedCallback(){
        this.innerHTML = `
        <div class="card" style="background:#ffeaa7">
            <h3>EVENTO AQUÍ</h3>
            <p>Doble click</p>
            <button>Doble Click</button>
        </div>
        `
        this.querySelector("button").ondblclick = ()=>{
            alert("Doble click detectado")
        }
    }
}
customElements.define("evento-dblclick", EventoDblClick)

//3
class EventoMouseOver extends HTMLElement{
    connectedCallback(){
        this.innerHTML = `
        <div class="card" style="background:#ffd6a5">
            <h3>EVENTO AQUÍ</h3>
            <p>Mouse over</p>
        </div>
        `
        this.onmouseover = ()=>{
            this.querySelector(".card").style.background = "#ffb703"
        }
    }
}
customElements.define("evento-mouseover", EventoMouseOver)

//4
class EventoMouseOut extends HTMLElement{
    connectedCallback(){
        this.innerHTML = `
        <div class="card" style="background:#b7e4c7">
            <h3>EVENTO AQUÍ</h3>
            <p>Mouse out</p>
        </div>
        `
        this.onmouseout = ()=>{
            this.querySelector(".card").style.background = "#b7e4c7"
        }
    }
}
customElements.define("evento-mouseout", EventoMouseOut)

//5
class EventoKeyDown extends HTMLElement{
    connectedCallback(){
        this.innerHTML = `
        <div class="card" style="background:#cdb4db">
            <h3>EVENTO AQUÍ</h3>
            <p>Key down</p>
            <input type="text" placeholder="Escribe algo">
        </div>
        `
        this.querySelector("input").onkeydown = (e)=>{
            console.log("Tecla:", e.key)
        }
    }
}
customElements.define("evento-keydown", EventoKeyDown)

//6
class EventoInput extends HTMLElement{
    connectedCallback(){
        this.innerHTML = `
        <div class="card" style="background:#f8edeb">
            <h3>EVENTO AQUÍ</h3>
            <p>Input event</p>
            <input type="text">
            <div id="texto"></div>
        </div>
        `
        let input = this.querySelector("input")
        let texto = this.querySelector("#texto")

        input.oninput = ()=>{
            texto.innerText = input.value
        }
    }
}
customElements.define("evento-input", EventoInput)

//7
class EventoChange extends HTMLElement{
    connectedCallback(){
        this.innerHTML = `
        <div class="card" style="background:#bde0fe">
            <h3>EVENTO AQUÍ</h3>
            <p>Change event</p>
            <select>
                <option>Seleccione</option>
                <option>Opción 1</option>
                <option>Opción 2</option>
            </select>
        </div>
        `
        this.querySelector("select").onchange = (e)=>{
            alert("Elegiste: " + e.target.value)
        }
    }
}
customElements.define("evento-change", EventoChange)

//8
class EventoSubmit extends HTMLElement{
    connectedCallback(){
        this.innerHTML = `
        <div class="card" style="background:#ffadad">
            <h3>EVENTO AQUÍ</h3>
            <p>Submit event</p>
            <form>
                <input type="text" required placeholder="Usuario">
                <button type="submit">Enviar</button>
            </form>
        </div>
        `
        this.querySelector("form").onsubmit = (e)=>{
            e.preventDefault()
            alert("Formulario enviado")
        }
    }
}
customElements.define("evento-submit", EventoSubmit)
