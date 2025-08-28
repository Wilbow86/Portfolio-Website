const pages = require.context("./pages/devlogs", false, /\.jsx$/);

const routes = pages.keys().map((path) => {
  const name = path.replace("./", "").replace(".jsx", "");
  return {
    path: `/projects/logs/${name.toLowerCase()}`,
    component: pages(path).default,
  };
});

export default routes;