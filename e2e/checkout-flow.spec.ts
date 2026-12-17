import { test, expect } from "@playwright/test";

const MOCK_PRODUCT = {
  id: "prod-uniforme-1",
  name: "Uniforme Oficial Conquistadores",
  description: "Material: Tela resistente\nCantidad: 1 unidad",
  price: 85000,
  salePrice: null,
  isPublished: true,
  isUniform: false,
  requiresPersonalization: false,
  requiresUnion: false,
  noInsigniaDiscount: 0,
  stock: 10,
  sizes: ["M"],
  categories: ["Uniformes"],
  images: ["/logos/log1.png"],
  reviews: [],
};

test("abre el carrito, completa envío en Medellín y genera orden sin errores de consola", async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(err.message));

  await page.route("http://localhost:4000/**", (route) =>
    route.fulfill({ status: 200, json: {} }),
  );
  await page.route("**/api/v1/settings*", (route) =>
    route.fulfill({ json: { associations: [], madeToOrderMonthlyLimit: 100, madeToOrderUsed: 0 } }),
  );
  await page.route("**/api/v1/auth/profile*", (route) =>
    route.fulfill({ status: 401, json: { error: "No autenticado" } }),
  );
  await page.route("**/api/v1/products/prod-uniforme-1*", (route) =>
    route.fulfill({ json: MOCK_PRODUCT }),
  );
  await page.route("**/api/v1/products*", (route) =>
    route.fulfill({ json: [MOCK_PRODUCT] }),
  );
  await page.route("**/api/v1/orders/preview*", (route) =>
    route.fulfill({ json: { subtotal: 85000, discount: 0, total: 85000, lines: [{ productId: "prod-uniforme-1", available: true, unitPrice: 85000, regularPrice: 85000 }] } }),
  );
  await page.route("**/api/v1/orders/quote*", async (route) => {
    return route.fulfill({
      status: 201,
      json: { id: "ord-e2e-1", status: "PENDING_ADVANCE", totalAmount: 85000, paidAmount: 0, items: [] },
    });
  });
  await page.route("**/api/v1/orders/track/ord-e2e-1*", (route) =>
    route.fulfill({
      json: {
        id: "ord-e2e-1",
        status: "PENDING_ADVANCE",
        totalAmount: 85000,
        paidAmount: 0,
        deliveryMethod: "MEDELLIN_DELIVERY",
        shippingAddress: "Calle 10 # 43A-20, El Poblado, Medellín",
        items: [],
        payments: [],
      },
    }),
  );

  await page.goto("/products/prod-uniforme-1");
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.getByRole("button", { name: /Añadir a la bolsa/i }).click();
  await page.getByRole("button", { name: "Ver carrito de compras" }).click();

  await page.getByLabel(/Domicilio en Medellín/i).check();
  await page.getByLabel("Tu nombre completo").fill("Laura Gómez");
  await page.getByLabel("Teléfono o WhatsApp").fill("3001234567");
  await page.getByPlaceholder("Dirección y barrio en Medellín").fill("Calle 10 # 43A-20, El Poblado, Medellín");

  await page.getByRole("button", { name: /Comprar Ahora/i }).click();
  await expect(page).toHaveURL(/\/checkout\/ord-e2e-1/);
  expect(consoleErrors).toEqual([]);
});
