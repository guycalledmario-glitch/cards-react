import Tarjeta from "./Tarjeta";

function App() {
  return (
    <div style={{ display: "flex", gap: "20px", height: "", padding: "20px" }}>
      <Tarjeta
        foto="https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480_1_5x/img/recipe/ras/Assets/9095F1E1-5407-4953-9228-49AC7AAA8288/Derivates/b183ba61-d10f-4b04-85a6-22a056371b7b.jpg"
        nombre="Tostada con aguacate"
        tipo="Desayuno"
        descripcion="Pan tostado con aguacate machacado y un huevo."
      />
      <Tarjeta
        foto="/paella.jpg"
        nombre="Paella de verduras"
        tipo="Comida"
        descripcion="Arroz con alcachofas, judías verdes y pimiento."
      />
      <Tarjeta
        foto="/tarta.jpg"
        nombre="Tarta de queso"
        tipo="Postre"
        descripcion="Cremosa por dentro y tostada por fuera."
      />
    </div>
  );
}

export default App;
