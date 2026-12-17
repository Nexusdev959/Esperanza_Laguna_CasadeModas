import { test, expect } from "@playwright/test";

const MOCK_PRODUCT = {
  id: "prod-cinta-1",
  name: "Cinta de Nombre y RH Conquistadores",
  description:
    "Medidas: 8 cm x 2 cm\nColor: Azul Rey\nMaterial: 100% Textil\nPersonalizado: Nombre + RH",
  price: 15000,
  salePrice: null,
  isPublished: true,
  isUniform: true,
  requiresPersonalization: true,
  requiresUnion: false,
  noInsigniaDiscount: 0,
  stock: 20,
  sizes: ["Única"],
  categories: ["Insignias y Parches"],
  images: ["/logos/log1.png"],
  reviews: [],
};

test("navega al catálogo, personaliza insignia con Nombre + RH y añade al carrito", async ({ page }) => {
  await page.route("**/api/v1/settings*", (route) =>
    route.fulfill({ json: { associations: [], madeToOrderMonthlyLimit: 100, madeToOrderUsed: 0 } }),
  );
  await page.route("**/api/v1/products/prod-cinta-1*", (route) =>
    route.fulfill({ json: MOCK_PRODUCT }),
  );
  await page.route("**/api/v1/products*", (route) =>
    route.fulfill({ json: [MOCK_PRODUCT] }),
  );
  await page.route("**/api/v1/orders/preview*", (route) =>
    route.fulfill({ json: { subtotal: 15000, discount: 0, total: 15000, lines: [] } }),
  );

  await page.goto("/catalogo");
  await expect(page.getByText("Cinta de Nombre y RH Conquistadores")).toBeVisible();
  await page.getByText("Cinta de Nombre y RH Conquistadores").first().click();

  await expect(page).toHaveURL(/\/products\/prod-cinta-1/);
  await expect(page.getByText("8 × 2 cm")).toBeVisible();
  await expect(page.getByText("100% Textil")).toBeVisible();

  await page.getByLabel("Nombre en la insignia del uniforme 1").fill("Ana Sofía");
  await page.getByLabel("RH del uniforme 1").selectOption("O+");
  await page.locator("#personalization").fill("Club Orión");

  await page.getByRole("button", { name: /Añadir a la bolsa/i }).click();
  await page.getByRole("button", { name: "Ver carrito de compras" }).click();
  await expect(page.getByRole("heading", { name: /Tu Carrito/i })).toBeVisible();
});
