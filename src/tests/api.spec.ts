import {test, expect} from "@playwright/test";
import Ajv from "ajv"
import { productByIdSchema } from "../schema/get-product-by-id.schema";
import { addProductSchema } from "../schema/add-product.schema";

const ajv = new Ajv()

test.describe('GET',()=>{
  test('',async({request})=>{
    const response = await request.get('/products/1',)
    const status = response.status()
    expect(status).toBe(200)
    const header = await response.headers()
    expect(header['content-type']).toContain('application/json')
    const body = await response.json()
    const validate = ajv.compile(productByIdSchema)
    const valid = validate(body)
    expect(valid).toBe(true)
  })
})

test.describe('POST', () => {
  test('', async ({ request }) => {
    const productData = {
        id: 195,
        title: "BMW Pencil",
        price: 19.99,
        stock: 50,
        category: "stationery"
      }
    const response = await request.post('/products/add', {
      data: productData
    })

    const status = response.status()
    expect(status).toBe(201)

    const header = await response.headers()
    expect(header['content-type']).toContain('application/json')

    const body = await response.json()
    const validate = ajv.compile(addProductSchema)
    const valid = validate(body)
    expect(valid).toBe(true)

    expect(body).toEqual(expect.objectContaining(productData))
  })
})

// test.describe('PUT',()=>{
  
// })

// test.describe('DELETE',()=>{
  
// })

