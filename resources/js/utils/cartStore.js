const CART_STORAGE_KEY = 'zeb_food_cart';
const CART_UPDATED_EVENT = 'zeb-food-cart-updated';

const toNumber = (value, fallback = 0) => {
    const numericValue = Number(value);

    return Number.isFinite(numericValue) ? numericValue : fallback;
};

const normalizeCartItem = (item) => {
    const unitPrice = toNumber(item?.unit_price ?? item?.price, 0);
    const quantity = Math.max(1, toNumber(item?.quantity, 1));
    const id = String(item?.product_id ?? item?.id ?? item?.slug ?? item?.name ?? `item-${Date.now()}`);

    return {
        id,
        product_id: item?.product_id ?? item?.id ?? null,
        name: item?.name ?? 'Product',
        description: item?.description ?? '',
        category: item?.category ?? '',
        image: item?.image ?? item?.image_url ?? '/images/logo.png',
        quantity,
        unit_price: unitPrice,
    };
};

const dispatchCartUpdated = (items) => {
    if (typeof window === 'undefined') {
        return;
    }

    window.dispatchEvent(
        new CustomEvent(CART_UPDATED_EVENT, {
            detail: items,
        })
    );
};

export const getCartItems = () => {
    if (typeof window === 'undefined') {
        return [];
    }

    try {
        const rawValue = window.localStorage.getItem(CART_STORAGE_KEY);

        if (!rawValue) {
            return [];
        }

        const parsedValue = JSON.parse(rawValue);

        if (!Array.isArray(parsedValue)) {
            return [];
        }

        return parsedValue.map(normalizeCartItem);
    } catch (error) {
        return [];
    }
};

export const saveCartItems = (items) => {
    const normalizedItems = items.map(normalizeCartItem);

    if (typeof window !== 'undefined') {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(normalizedItems));
    }

    dispatchCartUpdated(normalizedItems);

    return normalizedItems;
};

export const addCartItem = (product, quantity = 1) => {
    const currentItems = getCartItems();
    const normalizedProduct = normalizeCartItem({
        ...product,
        quantity,
    });

    const nextItems = currentItems.some((item) => item.id === normalizedProduct.id)
        ? currentItems.map((item) =>
              item.id === normalizedProduct.id
                  ? {
                        ...item,
                        quantity: item.quantity + normalizedProduct.quantity,
                    }
                  : item
          )
        : [...currentItems, normalizedProduct];

    return saveCartItems(nextItems);
};

export const updateCartItemQuantity = (itemId, quantity) => {
    const nextQuantity = Math.max(1, toNumber(quantity, 1));
    const nextItems = getCartItems().map((item) =>
        item.id === String(itemId)
            ? {
                  ...item,
                  quantity: nextQuantity,
              }
            : item
    );

    return saveCartItems(nextItems);
};

export const removeCartItem = (itemId) => {
    const nextItems = getCartItems().filter((item) => item.id !== String(itemId));

    return saveCartItems(nextItems);
};

export const clearCart = () => {
    if (typeof window !== 'undefined') {
        window.localStorage.removeItem(CART_STORAGE_KEY);
    }

    dispatchCartUpdated([]);
};

export const getCartCount = (items = getCartItems()) => items.reduce((sum, item) => sum + item.quantity, 0);

export const getCartSubtotal = (items = getCartItems()) =>
    items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0);

export const subscribeToCartChanges = (callback) => {
    if (typeof window === 'undefined') {
        return () => {};
    }

    const eventHandler = (event) => {
        callback(event.detail ?? getCartItems());
    };

    const storageHandler = (event) => {
        if (event.key === CART_STORAGE_KEY) {
            callback(getCartItems());
        }
    };

    window.addEventListener(CART_UPDATED_EVENT, eventHandler);
    window.addEventListener('storage', storageHandler);

    return () => {
        window.removeEventListener(CART_UPDATED_EVENT, eventHandler);
        window.removeEventListener('storage', storageHandler);
    };
};
