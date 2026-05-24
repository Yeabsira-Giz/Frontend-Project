
const petDatabase = [
    {
        id: 1,
        name: "Oliver",
        breed: "Golden Retriever",
        age: "2 months",
        price: 1000,
        image: "../assets/alex-meier-KGiQFgF7dkc-unsplash.jpg",
        description: "Friendly and playful Golden Retriever puppy",
        seller: "John Smith",
        rating: 4.5
    },
    {
        id: 2,
        name: "Luna",
        breed: "German Shepherd",
        age: "3 months",
        price: 1200,
        image: "../assets/baptist-standaert-mx0DEnfYxic-unsplash.jpg",
        description: "Intelligent and loyal German Shepherd pup",
        seller: "Emma Wilson",
        rating: 4.8
    },
    {
        id: 3,
        name: "Max",
        breed: "Labrador",
        age: "2 months",
        price: 950,
        image: "../assets/kabo-p6yH8VmGqxo-unsplash.jpg",
        description: "Energetic and loving Labrador puppy",
        seller: "Michael Brown",
        rating: 4.6
    }
];

const STORAGE_KEYS = {
    CART: 'petify_cart',
    FAVORITES: 'petify_favorites',
    USER: 'petify_user'
};
