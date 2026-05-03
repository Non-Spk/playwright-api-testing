export const addProductSchema = {
  type: "object",
  properties: {
    id: { type: "integer" },
    title: { type: "string" },
    price: { type: "number" },
    stock: { type: "integer" },
    category: { type: "string" }
  },
  required: ["id", "title", "price", "stock", "category"],
  additionalProperties: false
}