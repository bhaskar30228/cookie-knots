import { z } from 'zod';
export declare const createProductSchema: {
    body: z.ZodObject<{
        name: z.ZodString;
        slug: z.ZodString;
        description: z.ZodString;
        price: z.ZodNumber;
        images: z.ZodOptional<z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            altText: z.ZodOptional<z.ZodString>;
            order: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            url: string;
            altText?: string | undefined;
            order?: number | undefined;
        }, {
            url: string;
            altText?: string | undefined;
            order?: number | undefined;
        }>, "many">>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        slug: string;
        description: string;
        price: number;
        images?: {
            url: string;
            altText?: string | undefined;
            order?: number | undefined;
        }[] | undefined;
    }, {
        name: string;
        slug: string;
        description: string;
        price: number;
        images?: {
            url: string;
            altText?: string | undefined;
            order?: number | undefined;
        }[] | undefined;
    }>;
};
export declare const updateProductSchema: {
    body: z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        price: z.ZodOptional<z.ZodNumber>;
        isActive: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        name?: string | undefined;
        description?: string | undefined;
        price?: number | undefined;
        isActive?: boolean | undefined;
    }, {
        name?: string | undefined;
        description?: string | undefined;
        price?: number | undefined;
        isActive?: boolean | undefined;
    }>;
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
};
export declare const productQuerySchema: {
    querystring: z.ZodObject<{
        page: z.ZodDefault<z.ZodNumber>;
        limit: z.ZodDefault<z.ZodNumber>;
        isActive: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        page: number;
        limit: number;
        isActive?: boolean | undefined;
    }, {
        isActive?: boolean | undefined;
        page?: number | undefined;
        limit?: number | undefined;
    }>;
};
export declare const getProductByIdSchema: {
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
};
export declare const ProductResponseSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    slug: z.ZodString;
    description: z.ZodString;
    price: z.ZodNumber;
    isActive: z.ZodBoolean;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    name: string;
    slug: string;
    description: string;
    price: number;
    isActive: boolean;
    id: string;
    createdAt: string;
    updatedAt: string;
}, {
    name: string;
    slug: string;
    description: string;
    price: number;
    isActive: boolean;
    id: string;
    createdAt: string;
    updatedAt: string;
}>;
export declare const GetProductsResponseSchema: z.ZodObject<{
    products: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        slug: z.ZodString;
        description: z.ZodString;
        price: z.ZodNumber;
        isActive: z.ZodBoolean;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name: string;
        slug: string;
        description: string;
        price: number;
        isActive: boolean;
        id: string;
        createdAt: string;
        updatedAt: string;
    }, {
        name: string;
        slug: string;
        description: string;
        price: number;
        isActive: boolean;
        id: string;
        createdAt: string;
        updatedAt: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    products: {
        name: string;
        slug: string;
        description: string;
        price: number;
        isActive: boolean;
        id: string;
        createdAt: string;
        updatedAt: string;
    }[];
}, {
    products: {
        name: string;
        slug: string;
        description: string;
        price: number;
        isActive: boolean;
        id: string;
        createdAt: string;
        updatedAt: string;
    }[];
}>;
export declare const CreateProductResponseSchema: z.ZodObject<{
    product: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        slug: z.ZodString;
        description: z.ZodString;
        price: z.ZodNumber;
        isActive: z.ZodBoolean;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name: string;
        slug: string;
        description: string;
        price: number;
        isActive: boolean;
        id: string;
        createdAt: string;
        updatedAt: string;
    }, {
        name: string;
        slug: string;
        description: string;
        price: number;
        isActive: boolean;
        id: string;
        createdAt: string;
        updatedAt: string;
    }>;
}, "strip", z.ZodTypeAny, {
    product: {
        name: string;
        slug: string;
        description: string;
        price: number;
        isActive: boolean;
        id: string;
        createdAt: string;
        updatedAt: string;
    };
}, {
    product: {
        name: string;
        slug: string;
        description: string;
        price: number;
        isActive: boolean;
        id: string;
        createdAt: string;
        updatedAt: string;
    };
}>;
export declare const UpdateProductResponseSchema: z.ZodObject<{
    updatedProduct: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        slug: z.ZodString;
        description: z.ZodString;
        price: z.ZodNumber;
        isActive: z.ZodBoolean;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name: string;
        slug: string;
        description: string;
        price: number;
        isActive: boolean;
        id: string;
        createdAt: string;
        updatedAt: string;
    }, {
        name: string;
        slug: string;
        description: string;
        price: number;
        isActive: boolean;
        id: string;
        createdAt: string;
        updatedAt: string;
    }>;
}, "strip", z.ZodTypeAny, {
    updatedProduct: {
        name: string;
        slug: string;
        description: string;
        price: number;
        isActive: boolean;
        id: string;
        createdAt: string;
        updatedAt: string;
    };
}, {
    updatedProduct: {
        name: string;
        slug: string;
        description: string;
        price: number;
        isActive: boolean;
        id: string;
        createdAt: string;
        updatedAt: string;
    };
}>;
export type UpdateProductParams = {
    id: string;
};
export type CreateProductInput = z.infer<typeof createProductSchema.body>;
export type UpdateProductInput = z.infer<typeof updateProductSchema.body>;
export type ProductQueryInput = z.infer<typeof productQuerySchema.querystring>;
