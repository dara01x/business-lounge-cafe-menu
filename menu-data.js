// Menu Data Management - Business Lounge Cafe
// This file handles all menu data operations using localStorage

class MenuDataManager {
    constructor() {
        this.storageKey = 'business_lounge_menu_data';
        this.initializeData();
    }

    // Initialize data with existing menu items from the website
    initializeData() {
        if (!this.hasData()) {
            this.loadDefaultData();
        }
    }

    // Check if menu data exists in localStorage
    hasData() {
        return localStorage.getItem(this.storageKey) !== null;
    }

    // Load default menu data from the website
    loadDefaultData() {
        const defaultData = {
            drinks: [
                // Ice Coffee
                {
                    id: 'ice-latte',
                    name: 'Ice Latte',
                    price: 4500,
                    description: 'Our signature iced latte with perfectly balanced espresso and milk.',
                    category: 'drinks',
                    subcategory: 'ice-coffee',
                    image: './images/ايس لاتيه.JPG'
                },
                {
                    id: 'ice-vanilla-latte',
                    name: 'Ice Vanilla Latte',
                    price: 5000,
                    description: 'Smooth iced latte infused with premium vanilla flavor.',
                    category: 'drinks',
                    subcategory: 'ice-coffee',
                    image: './images/فانيلا ايس لاتيه.JPG'
                },
                {
                    id: 'ice-caramel-macchiato',
                    name: 'Ice Caramel Macchiato',
                    price: 5000,
                    description: 'Creamy iced latte drizzled with rich caramel flavor.',
                    category: 'drinks',
                    subcategory: 'ice-coffee',
                    image: './images/ايس كراميل ماكياتو.JPG'
                },
                {
                    id: 'ice-hazelnut-latte',
                    name: 'Ice Hazelnut Latte',
                    price: 5000,
                    description: 'Aromatic hazelnut blended perfectly with our signature iced latte.',
                    category: 'drinks',
                    subcategory: 'ice-coffee',
                    image: './images/ايس هيزل نات لاتيه.JPG'
                },
                {
                    id: 'ice-pistachio-latte',
                    name: 'Ice Pistachio Latte',
                    price: 5000,
                    description: 'Luxurious pistachio flavor combined with our creamy iced latte.',
                    category: 'drinks',
                    subcategory: 'ice-coffee',
                    image: './images/ايس بستاشيو لاتيه.JPG'
                },
                {
                    id: 'ice-spanish-latte',
                    name: 'Ice Spanish Latte',
                    price: 5000,
                    description: 'Iced latte with condensed milk for a sweet, rich flavor.',
                    category: 'drinks',
                    subcategory: 'ice-coffee',
                    image: './images/ايس سبانيش لاتيه.JPG'
                },
                {
                    id: 'ice-rose-latte',
                    name: 'Ice Rose Latte',
                    price: 5000,
                    description: 'Elegant iced latte infused with delicate rose flavor for a floral, aromatic experience.',
                    category: 'drinks',
                    subcategory: 'ice-coffee',
                    image: './images/ايس روز لاتيه.JPG'
                },
                {
                    id: 'ice-flat-white',
                    name: 'Ice Flat White',
                    price: 5000,
                    description: 'Smooth double espresso combined with velvety cold milk, creating a strong yet balanced refreshing coffee experience.',
                    category: 'drinks',
                    subcategory: 'ice-coffee',
                    image: './images/ايس فلات وايت.JPG'
                },
                {
                    id: 'ice-honey-almond-milk-flat-white',
                    name: 'Ice Honey Almond Milk Flat White',
                    price: 6000,
                    description: 'Refreshing iced flat white made with almond milk and sweetened with natural honey, perfect for a dairy-free option.',
                    category: 'drinks',
                    subcategory: 'ice-coffee',
                    image: './images/ايس هوني الموند ميلك فلات وايت.JPG'
                },
                {
                    id: 'sunset-ice-coffee',
                    name: 'Sunset Ice Coffee',
                    price: 5500,
                    description: 'A beautiful layered iced coffee drink with sunset colors, combining rich espresso with creamy milk.',
                    category: 'drinks',
                    subcategory: 'ice-coffee',
                    image: './images/sunset ice caffe 5500.PNG'
                },
                {
                    id: 'lemonade-coffee',
                    name: 'Lemonade Coffee',
                    price: 5500,
                    description: 'A refreshing blend of coffee and lemonade, creating a unique and invigorating iced drink perfect for warm days.',
                    category: 'drinks',
                    subcategory: 'ice-coffee',
                    image: './images/Lemonade Coffee.png'
                },

                // Hot Coffee
                {
                    id: 'hot-latte',
                    name: 'Latte',
                    price: 4500,
                    description: 'Our signature latte with perfectly balanced espresso and milk.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/لاتيه.JPG'
                },
                {
                    id: 'vanilla-latte',
                    name: 'Vanilla Latte',
                    price: 5000,
                    description: 'Smooth latte infused with premium vanilla flavor.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/فانيلا لاتيه.JPG'
                },
                {
                    id: 'caramel-latte',
                    name: 'Caramel Latte',
                    price: 5000,
                    description: 'Creamy latte drizzled with rich caramel flavor.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/كراميل لاتيه.JPG'
                },
                {
                    id: 'hazelnut-latte',
                    name: 'Hazelnut Latte',
                    price: 5000,
                    description: 'Aromatic hazelnut blended perfectly with our signature latte.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/هيزل نت لاتيه.JPG'
                },
                {
                    id: 'coconut-cappuccino',
                    name: 'Coconut Cappuccino',
                    price: 5500,
                    description: 'Tropical coconut flavor mixed with our refreshing cappuccino.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/كوكونات كاباجينو.JPG'
                },
                {
                    id: 'pistachio-latte',
                    name: 'Pistachio Latte',
                    price: 5000,
                    description: 'Luxurious pistachio flavor combined with our creamy latte.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/بستاشيو لاتيه.JPG'
                },
                {
                    id: 'cinnamon-latte',
                    name: 'Cinnamon Latte',
                    price: 5000,
                    description: 'Warm cinnamon spice mixed with our refreshing latte.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/سينمون لاتيه.JPG'
                },
                {
                    id: 'spanish-latte',
                    name: 'Spanish Latte',
                    price: 5000,
                    description: 'Latte with condensed milk for a sweet, rich flavor.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/سبانيش لاتيه.JPG'
                },
                {
                    id: 'rose-latte',
                    name: 'Rose Latte',
                    price: 5000,
                    description: 'Elegant latte infused with delicate rose flavor for a floral, aromatic experience.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/روز لاتيه.JPG'
                },
                {
                    id: 'americano',
                    name: 'Americano',
                    price: 4500,
                    description: 'Rich espresso diluted with hot water for a balanced flavor.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/امريكانو.JPG'
                },
                {
                    id: 'v60',
                    name: 'V60',
                    price: 6000,
                    description: 'Pour-over coffee with a clean, bright flavor profile.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/في 60.JPG'
                },
                {
                    id: 'honey-almond-milk-flat-white',
                    name: 'Honey Almond Milk Flat White',
                    price: 6000,
                    description: 'Delicate flat white made with almond milk and sweetened with honey.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/هوني الموند ميلك فلات وايت.JPG'
                },
                {
                    id: 'turkish-coffee',
                    name: 'Turkish Coffee',
                    price: 3000,
                    description: 'Traditional finely-ground coffee brewed in a cezve.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/تركش كوفي.JPG'
                },
                {
                    id: 'caramel-macchiato',
                    name: 'Caramel Macchiato',
                    price: 5000,
                    description: 'Espresso with steamed milk, vanilla, and caramel drizzle.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/كراميل ماكياتو.JPG'
                },
                {
                    id: 'coffee-mocha',
                    name: 'Coffee Mocha',
                    price: 5000,
                    description: 'Espresso with steamed milk and rich chocolate flavor.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/موكا.JPG'
                },
                {
                    id: 'filter-coffee',
                    name: 'Filter Coffee',
                    price: 6000,
                    description: 'Classic drip coffee with a smooth, balanced taste.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/فلتر كوفي.JPG'
                },
                {
                    id: 'cinnamon-dolce-cream',
                    name: 'Cinnamon Dolce Cream',
                    price: 6000,
                    description: 'Sweet, spiced coffee topped with cinnamon dolce flavored cream.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/سينمون دولجا كريم.JPG'
                },
                {
                    id: 'cappuccino',
                    name: 'Cappuccino',
                    price: 5000,
                    description: 'Classic espresso topped with steamed milk and thick foam.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/كاباتشينو.JPG'
                },
                {
                    id: 'hot-chocolate',
                    name: 'Hot Chocolate',
                    price: 4000,
                    description: 'Rich and creamy hot chocolate made with premium cocoa.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/هوت جوكليت.JPG'
                },
                {
                    id: 'hot-chocolate-marshmallow',
                    name: 'Hot Chocolate Marshmallow',
                    price: 5000,
                    description: 'Decadent hot chocolate topped with fluffy marshmallows.',
                    category: 'drinks',
                    subcategory: 'hot-coffee',
                    image: './images/مارشاميلو هوت جوكليت.JPG'
                },

                // Espresso variants
                {
                    id: 'espresso-single',
                    name: 'Espresso Single',
                    price: 3000,
                    description: 'A concentrated shot of rich, pure coffee flavor.',
                    category: 'drinks',
                    subcategory: 'espresso',
                    image: './images/اسبريسو سنكل.jpg'
                },
                {
                    id: 'espresso-double',
                    name: 'Espresso Double',
                    price: 4000,
                    description: 'Two shots of our premium espresso for an extra kick.',
                    category: 'drinks',
                    subcategory: 'espresso',
                    image: './images/اسبريسو دبل.JPG'
                },
                {
                    id: 'espresso-con-panna',
                    name: 'Espresso Con Panna',
                    price: 3500,
                    description: 'Espresso topped with a dollop of whipped cream.',
                    category: 'drinks',
                    subcategory: 'espresso',
                    image: './images/اسبريسو كومبانا.JPG'
                },
                {
                    id: 'espresso-affogato',
                    name: 'Espresso Affogato',
                    price: 5000,
                    description: 'Hot espresso poured over a scoop of vanilla ice cream.',
                    category: 'drinks',
                    subcategory: 'espresso',
                    image: './images/اسبريسو افوكادو.JPG'
                },
                {
                    id: 'espresso-macchiato',
                    name: 'Espresso Macchiato',
                    price: 3500,
                    description: 'Espresso "stained" with a small amount of foamed milk.',
                    category: 'drinks',
                    subcategory: 'espresso',
                    image: './images/اسبريسو مكياتو.JPG'
                },
                {
                    id: 'orange-espresso',
                    name: 'Orange Espresso',
                    price: 5000,
                    description: 'A unique citrusy twist on traditional espresso with refreshing orange notes.',
                    category: 'drinks',
                    subcategory: 'espresso',
                    image: './images/Orange espresso .png'
                },
                {
                    id: 'espresso-martini',
                    name: 'Espresso Martini',
                    price: 5500,
                    description: 'A sophisticated blend of espresso, vodka, and coffee liqueur, creating an elegant cocktail-inspired coffee experience.',
                    category: 'drinks',
                    subcategory: 'espresso',
                    image: './images/Espresso martini.png'
                }
            ],
            
            desserts: [
                {
                    id: 'san-sebastian',
                    name: 'San Sebastián',
                    price: 6000,
                    description: 'Traditional Basque-style burnt cheesecake with a creamy center and caramelized exterior, offering a perfect balance of sweet and smoky flavors.',
                    category: 'desserts',
                    image: 'https://media.30seconds.com/tip/lg/Basque-Burnt-Cheesecake-Recipe-San-Sebastian-Cheesecake-Is-48939-3dd2d8fd24-1660594493.jpg'
                },
                {
                    id: 'chocolate-cake',
                    name: 'Chocolate Cake',
                    price: 5000,
                    description: 'Rich and moist chocolate cake with a velvety ganache coating, perfect for satisfying your chocolate cravings.',
                    category: 'desserts',
                    image: 'https://img.freepik.com/free-photo/delicious-dessert-table_23-2150857740.jpg'
                },
                {
                    id: 'croissant',
                    name: 'Croissant',
                    price: 3500,
                    description: 'Buttery, flaky traditional French croissant with a golden exterior and delicate, airy layers inside.',
                    category: 'desserts',
                    image: 'https://img.freepik.com/free-photo/french-croissants-cardboard-box-cloth_23-2148432404.jpg'
                },
                {
                    id: 'nutella-croissant',
                    name: 'Nutella Croissant',
                    price: 5000,
                    description: 'Flaky croissant filled with rich hazelnut chocolate Nutella spread, creating the perfect balance of buttery pastry and chocolate decadence.',
                    category: 'desserts',
                    image: 'https://img.freepik.com/free-photo/side-view-croissant-decorated-with-chocolate-wooden-board_140725-10171.jpg'
                },
                {
                    id: 'pistachio-croissant',
                    name: 'Pistachio Croissant',
                    price: 5000,
                    description: 'Buttery croissant filled with premium pistachio cream, offering a nutty, slightly sweet flavor profile with a beautiful green hue.',
                    category: 'desserts',
                    image: 'https://img.freepik.com/free-photo/high-angle-tasty-colomba-with-pistachio_23-2149341719.jpg'
                },
                {
                    id: 'crepe',
                    name: 'Crepe',
                    price: 4500,
                    description: 'Thin, delicate French-style crepe generously spread with Nutella, folded to perfection and optionally topped with powdered sugar.',
                    category: 'desserts',
                    image: './images/Crepe.png'
                },
                {
                    id: 'coffee-jelly',
                    name: 'Coffee Jelly',
                    price: 6000,
                    description: 'Refreshing dessert featuring coffee-flavored jelly cubes served with a layer of sweet cream, creating a perfect blend of bitter and sweet notes.',
                    category: 'desserts',
                    image: './images/jelly 1.jpg'
                },
                {
                    id: 'nutella-cookie',
                    name: 'Nutella Cookie',
                    price: 3000,
                    description: 'Soft, chewy cookies with a generous Nutella filling in the center, creating a delightful chocolate hazelnut surprise with every bite.',
                    category: 'desserts',
                    image: 'https://www.how-tasty.com/wp-content/uploads/2020/05/IMG_7447-PP.jpg'
                },
                {
                    id: 'lotus-cookie',
                    name: 'Lotus Cookie',
                    price: 4500,
                    description: 'Freshly baked cookies with a creamy Lotus Biscoff spread center, combining the spiced caramel flavor of the spread with a perfect cookie texture.',
                    category: 'desserts',
                    image: 'https://images.squarespace-cdn.com/content/v1/60a512e897a1d73dda74b9b1/1623933666093-43YM24K12SL6FVNXMN5L/DSC02031.jpg'
                },
                {
                    id: 'brownie-cake',
                    name: 'Brownie Cake',
                    price: 5000,
                    description: 'Rich and fudgy chocolate brownie cake with a moist interior and slightly crisp top, perfect for chocolate lovers seeking an indulgent dessert experience.',
                    category: 'desserts',
                    image: './images/browney cake.jpg'
                },
                {
                    id: 'cookie',
                    name: 'Cookie',
                    price: 1500,
                    description: 'Classic homemade cookie with crisp edges and a soft, chewy center - the perfect sweet treat for any time of day.',
                    category: 'desserts',
                    image: 'https://assets.bonappetit.com/photos/5ca534485e96521ff23b382b/1:1/w_2700,h_2700,c_limit/chocolate-chip-cookie.jpg'
                },
                {
                    id: 'cheese-cake',
                    name: 'Cheese Cake',
                    price: 5000,
                    description: 'Creamy, smooth cheesecake with a buttery graham cracker crust, topped with a delicate berry compote.',
                    category: 'desserts',
                    image: 'https://www.onceuponachef.com/images/2017/12/cheesecake-1200x1393.jpg'
                },
                {
                    id: 'pistachio-cookie',
                    name: 'Pistachio Cookie',
                    price: 4500,
                    description: 'Delicate cookie with rich pistachio flavor, chopped nuts throughout, and a subtle sweetness that highlights the natural nuttiness.',
                    category: 'desserts',
                    image: 'https://teakandthyme.com/wp-content/uploads/2024/12/pistachio-cream-cookies-DSC_3367-1x1-1200.jpg'
                },
                {
                    id: 'kinder-cookie',
                    name: 'Kinder Cookie',
                    price: 3000,
                    description: 'Soft-baked cookie featuring the beloved Kinder chocolate, offering a perfect combination of milk chocolate and hazelnut flavors.',
                    category: 'desserts',
                    image: 'https://richanddelish.com/wp-content/uploads/2022/02/kinder-cookies-fi-1.jpg'
                },
                {
                    id: 'ice-grano',
                    name: 'Ice Grano',
                    price: 6500,
                    description: 'A refreshing Italian-style granita dessert with a smooth, icy texture and intense flavor, perfect for cooling down on warm days.',
                    category: 'desserts',
                    image: './images/Ice Grano.png'
                },
                {
                    id: 'ice-cream',
                    name: 'Ice Cream',
                    price: 5000,
                    description: 'Creamy, rich ice cream made with premium ingredients, available in various delicious flavors to satisfy your sweet cravings.',
                    category: 'desserts',
                    image: './images/Ice cream.png'
                }
            ],

            hookah: [
                {
                    id: 'english-hookah',
                    name: 'English Hookah',
                    price: 10000,
                    description: 'Classic English tobacco blend with a smooth, refined flavor profile.',
                    category: 'hookah',
                    image: 'https://images.pexels.com/photos/4563735/pexels-photo-4563735.jpeg'
                },
                {
                    id: 'business-hookah',
                    name: 'Business Hookah',
                    price: 10000,
                    description: 'Our signature house blend with unique flavors, perfect for the distinguished patron.',
                    category: 'hookah',
                    image: 'https://images.pexels.com/photos/5923508/pexels-photo-5923508.jpeg'
                },
                {
                    id: 'natural-hookah',
                    name: 'Natural Hookah',
                    price: 10000,
                    description: 'Pure tobacco blend for a smooth, authentic hookah experience without added flavors.',
                    category: 'hookah',
                    image: 'https://images.pexels.com/photos/4563735/pexels-photo-4563735.jpeg'
                },
                {
                    id: 'gum-mint-hookah',
                    name: 'Gum and Mint Hookah',
                    price: 10000,
                    description: 'Refreshing combination of bubblegum sweetness and cool mint for a unique flavor experience.',
                    category: 'hookah',
                    image: 'https://images.pexels.com/photos/4563735/pexels-photo-4563735.jpeg'
                },
                {
                    id: 'lemon-mint-hookah',
                    name: 'Lemon and Mint Hookah',
                    price: 10000,
                    description: 'Zesty lemon blended with cooling mint for a refreshing and invigorating session.',
                    category: 'hookah',
                    image: 'https://images.pexels.com/photos/5923508/pexels-photo-5923508.jpeg'
                }
            ]
        };

        this.saveData(defaultData);
    }

    // Save data to localStorage
    saveData(data) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error saving menu data:', error);
            return false;
        }
    }

    // Load data from localStorage
    loadData() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error loading menu data:', error);
            return null;
        }
    }

    // Get all menu items
    getAllItems() {
        const data = this.loadData();
        return data || { drinks: [], desserts: [], hookah: [] };
    }

    // Get items by category
    getItemsByCategory(category) {
        const data = this.getAllItems();
        return data[category] || [];
    }

    // Get items by subcategory
    getItemsBySubcategory(category, subcategory) {
        const items = this.getItemsByCategory(category);
        return items.filter(item => item.subcategory === subcategory);
    }

    // Get single item by ID
    getItemById(id) {
        const data = this.getAllItems();
        for (const category in data) {
            const item = data[category].find(item => item.id === id);
            if (item) return item;
        }
        return null;
    }

    // Add new item
    addItem(item) {
        try {
            const data = this.getAllItems();
            
            // Generate unique ID if not provided
            if (!item.id) {
                item.id = this.generateUniqueId(item.name);
            }

            // Ensure the category array exists
            if (!data[item.category]) {
                data[item.category] = [];
            }

            // Add timestamp
            item.createdAt = new Date().toISOString();
            item.updatedAt = new Date().toISOString();

            data[item.category].push(item);
            return this.saveData(data) ? item : null;
        } catch (error) {
            console.error('Error adding item:', error);
            return null;
        }
    }

    // Update existing item
    updateItem(id, updatedItem) {
        try {
            const data = this.getAllItems();
            
            for (const category in data) {
                const itemIndex = data[category].findIndex(item => item.id === id);
                if (itemIndex !== -1) {
                    // Preserve creation date and update timestamp
                    updatedItem.createdAt = data[category][itemIndex].createdAt;
                    updatedItem.updatedAt = new Date().toISOString();
                    updatedItem.id = id; // Ensure ID is preserved
                    
                    data[category][itemIndex] = updatedItem;
                    return this.saveData(data) ? updatedItem : null;
                }
            }
            return null;
        } catch (error) {
            console.error('Error updating item:', error);
            return null;
        }
    }

    // Delete item
    deleteItem(id) {
        try {
            const data = this.getAllItems();
            
            for (const category in data) {
                const itemIndex = data[category].findIndex(item => item.id === id);
                if (itemIndex !== -1) {
                    const deletedItem = data[category].splice(itemIndex, 1)[0];
                    return this.saveData(data) ? deletedItem : null;
                }
            }
            return null;
        } catch (error) {
            console.error('Error deleting item:', error);
            return null;
        }
    }

    // Search items
    searchItems(query, category = null) {
        const data = this.getAllItems();
        const searchTerm = query.toLowerCase().trim();
        let results = [];

        const categoriesToSearch = category ? [category] : Object.keys(data);

        categoriesToSearch.forEach(cat => {
            if (data[cat]) {
                const filtered = data[cat].filter(item => 
                    item.name.toLowerCase().includes(searchTerm) ||
                    item.description.toLowerCase().includes(searchTerm) ||
                    (item.subcategory && item.subcategory.toLowerCase().includes(searchTerm))
                );
                results = results.concat(filtered);
            }
        });

        return results;
    }

    // Get statistics
    getStatistics() {
        const data = this.getAllItems();
        return {
            drinks: data.drinks ? data.drinks.length : 0,
            desserts: data.desserts ? data.desserts.length : 0,
            hookah: data.hookah ? data.hookah.length : 0,
            total: (data.drinks ? data.drinks.length : 0) + 
                   (data.desserts ? data.desserts.length : 0) + 
                   (data.hookah ? data.hookah.length : 0)
        };
    }

    // Export data
    exportData() {
        const data = this.getAllItems();
        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `business-lounge-menu-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(link.href);
    }

    // Import data
    importData(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                try {
                    const importedData = JSON.parse(e.target.result);
                    
                    // Validate data structure
                    if (this.validateImportData(importedData)) {
                        if (this.saveData(importedData)) {
                            resolve(importedData);
                        } else {
                            reject(new Error('Failed to save imported data'));
                        }
                    } else {
                        reject(new Error('Invalid data format'));
                    }
                } catch (error) {
                    reject(new Error('Invalid JSON file'));
                }
            };
            
            reader.onerror = () => reject(new Error('Failed to read file'));
            reader.readAsText(file);
        });
    }

    // Validate import data structure
    validateImportData(data) {
        if (!data || typeof data !== 'object') return false;
        
        const requiredCategories = ['drinks', 'desserts', 'hookah'];
        const requiredItemFields = ['id', 'name', 'price', 'category'];
        
        for (const category of requiredCategories) {
            if (!Array.isArray(data[category])) return false;
            
            for (const item of data[category]) {
                if (!requiredItemFields.every(field => field in item)) return false;
                if (typeof item.price !== 'number' || item.price < 0) return false;
            }
        }
        
        return true;
    }

    // Generate unique ID
    generateUniqueId(name) {
        const baseId = name.toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .replace(/\s+/g, '-');
        
        let id = baseId;
        let counter = 1;
        
        // Check if ID already exists
        while (this.getItemById(id)) {
            id = `${baseId}-${counter}`;
            counter++;
        }
        
        return id;
    }

    // Clear all data (for testing purposes)
    clearAllData() {
        try {
            localStorage.removeItem(this.storageKey);
            return true;
        } catch (error) {
            console.error('Error clearing data:', error);
            return false;
        }
    }

    // Reset to default data
    resetToDefault() {
        this.clearAllData();
        this.loadDefaultData();
        return this.getAllItems();
    }
}

// Create global instance
window.menuDataManager = new MenuDataManager();