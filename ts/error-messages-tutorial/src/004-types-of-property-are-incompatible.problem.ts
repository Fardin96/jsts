type config = {
  routes: {
    path: string;
    component: string;
  }[];
};

const routingConfig: config = {
  routes: [
    {
      path: 'home',
      component: 'HomeComponent',
    },
    {
      path: 'about',
      component: '12',
    },
    {
      path: 'contact',
      component: 'ContactComponent',
    },
  ],
};

const createRoutes = (config: config) => {};

createRoutes(routingConfig);
