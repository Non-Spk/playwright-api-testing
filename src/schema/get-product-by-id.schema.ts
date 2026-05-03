export const productByIdSchema = {
  type: "object",
  properties: {
    id: { type: "integer" },
    title: { type: "string" },
    description: { type: "string" },
    category: { type: "string" },
    price: { type: "number" },
    discountPercentage: { type: "number" },
    rating: { type: "number" },
    stock: { type: "integer" },
    tags: {
      type: "array",
      items: { type: "string" }
    },
    brand: { type: "string" },
    sku: { type: "string" },
    weight: { type: "number" },
    dimensions: {
      type: "object",
      properties: {
        width: { type: "number" },
        height: { type: "number" },
        depth: { type: "number" }
      },
      required: ["width", "height", "depth"],
      additionalProperties: false
    },
    warrantyInformation: { type: "string" },
    shippingInformation: { type: "string" },
    availabilityStatus: { type: "string" },
    reviews: {
      type: "array",
      items: {
        type: "object",
        properties: {
          rating: { type: "number" },
          comment: { type: "string" },
          date: { type: "string" },
          reviewerName: { type: "string" },
          reviewerEmail: { type: "string" }
        },
        required: ["rating", "comment", "date", "reviewerName", "reviewerEmail"],
        additionalProperties: false
      }
    },
    returnPolicy: { type: "string" },
    minimumOrderQuantity: { type: "integer" },
    meta: {
      type: "object",
      properties: {
        createdAt: { type: "string" },
        updatedAt: { type: "string" },
        barcode: { type: "string" },
        qrCode: { type: "string" }
      },
      required: ["createdAt", "updatedAt", "barcode", "qrCode"],
      additionalProperties: false
    },
    images: {
      type: "array",
      items: { type: "string" }
    },
    thumbnail: { type: "string" }
  },
  required: [
    "id",
    "title",
    "description",
    "category",
    "price",
    "discountPercentage",
    "rating",
    "stock",
    "tags",
    "brand",
    "sku",
    "weight",
    "dimensions",
    "warrantyInformation",
    "shippingInformation",
    "availabilityStatus",
    "reviews",
    "returnPolicy",
    "minimumOrderQuantity",
    "meta",
    "images",
    "thumbnail"
  ],
  additionalProperties: false
}