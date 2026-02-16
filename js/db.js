// Local Database 
const DB = {

    initialFood: typeof foodItems !== 'undefined' ? foodItems : [],


    init() {
        // Force refresh if images were previously missing or single strings
        const savedFood = localStorage.getItem('navigi_food_items');
        if (!savedFood || savedFood.includes('unsplash.com/photo-1559500186-6361a94a4855')) {
            localStorage.setItem('navigi_food_items', JSON.stringify(this.initialFood));
        }
        if (!localStorage.getItem('navigi_users')) {
            localStorage.setItem('navigi_users', JSON.stringify([]));
        }
    },

    // Food Operations
    getFood() {
        this.init();
        return JSON.parse(localStorage.getItem('navigi_food_items'));
    },

    saveFood(items) {
        localStorage.setItem('navigi_food_items', JSON.stringify(items));
    },

    addFood(item) {
        const items = this.getFood();
        item.id = Date.now(); // Simple unique ID
        items.unshift(item); // Add to front
        this.saveFood(items);
        return item;
    },

    deleteFood(id) {
        let items = this.getFood();
        items = items.filter(i => i.id !== id);
        this.saveFood(items);
    },

    // User Operations
    getUsers() {
        this.init();
        return JSON.parse(localStorage.getItem('navigi_users'));
    },

    addUser(user) {
        const users = this.getUsers();
        users.push(user);
        localStorage.setItem('navigi_users', JSON.stringify(users));
    },

    findUser(email, password) {
        const users = this.getUsers();
        return users.find(u => u.email === email && u.password === password);
    }
};

// Auto-init on load
DB.init();
