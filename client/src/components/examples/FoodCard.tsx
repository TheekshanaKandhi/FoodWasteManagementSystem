import FoodCard from '../FoodCard';
import produceImage from '@assets/generated_images/Fresh_produce_donation_box_a33ac358.png';
import mealsImage from '@assets/generated_images/Prepared_meal_containers_5d487693.png';
import bakeryImage from '@assets/generated_images/Bakery_donation_items_82c92275.png';

export default function FoodCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {/* Available items for recipient */}
      <FoodCard
        id="1"
        title="Fresh Vegetable Box"
        description="Mixed seasonal vegetables including tomatoes, lettuce, carrots, and more"
        quantity="2-3 kg"
        foodType="vegetarian"
        expiryTime="2 hours"
        location="Downtown Community Center"
        distance="0.5 km away"
        donorName="Green Grocer"
        imageUrl={produceImage}
        status="available"
        userRole="recipient"
        servings={8}
      />

      <FoodCard
        id="2"
        title="Prepared Lunch Meals"
        description="Healthy home-cooked meals with rice, vegetables, and protein"
        quantity="10 containers"
        foodType="non-vegetarian"
        expiryTime="4 hours"
        location="Sunny Restaurant"
        distance="1.2 km away"
        donorName="Chef Maria"
        imageUrl={mealsImage}
        status="available"
        userRole="recipient"
        servings={10}
      />

      <FoodCard
        id="3"
        title="Fresh Bakery Items"
        description="Artisanal bread, pastries, and baked goods from today"
        quantity="15 items"
        foodType="vegetarian"
        expiryTime="6 hours"
        location="Corner Bakery"
        distance="0.8 km away"
        donorName="Baker John"
        imageUrl={bakeryImage}
        status="claimed"
        userRole="recipient"
        servings={20}
      />

      {/* Donor view */}
      <FoodCard
        id="4"
        title="Organic Produce"
        description="Fresh organic vegetables and fruits"
        quantity="5 kg"
        foodType="vegan"
        expiryTime="12 hours"
        location="Farmer's Market"
        distance="2.1 km away"
        donorName="You"
        imageUrl={produceImage}
        status="available"
        userRole="donor"
        servings={15}
      />

      {/* Not logged in view */}
      <FoodCard
        id="5"
        title="Community Meal Prep"
        description="Large batch of prepared meals for community distribution"
        quantity="20 portions"
        foodType="vegetarian"
        expiryTime="3 hours"
        location="Community Kitchen"
        distance="1.5 km away"
        donorName="Community Kitchen"
        imageUrl={mealsImage}
        status="available"
        userRole={null}
        servings={20}
      />

      {/* Expired item */}
      <FoodCard
        id="6"
        title="Day-old Pastries"
        description="Various pastries and baked goods from yesterday"
        quantity="8 items"
        foodType="vegetarian"
        expiryTime="expired"
        location="Downtown Café"
        distance="0.3 km away"
        donorName="Café Owner"
        imageUrl={bakeryImage}
        status="expired"
        userRole="recipient"
        servings={8}
      />
    </div>
  );
}