import customer from "./customerRoutes.js";

const routes = (app) => {
    app.route("/").get((req, res) => {
        res.status(200).send({ titulo: "API para Gerenciamento de Clientes" });
    });

    app.use(customer);
};

export default routes;