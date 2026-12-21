"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { FOOD_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  AllergenCheck,
  BrunchTable,
  BurgerBuilder,
  DishOfTheDay,
  DumplingCount,
  FreshBatch,
  NutritionFacts,
  Omakase,
  PancakeStack,
  PizzaSlices,
  PokeBuilder,
  RamenHeat,
  TacoTuesday,
  TypesetMenu,
} from "@/components/application/food/food-menu";
import {
  AperitivoHour,
  BeerFlight,
  BrewRatio,
  CaffeineTracker,
  CocktailSpec,
  IcedStory,
  LemonadeStand,
  MatchaRitual,
  SingleOrigin,
  SmoothieBlender,
  StampCard,
  SteepTimer,
  WinePairing,
  YourUsual,
} from "@/components/application/food/food-drinks";
import {
  CartLines,
  CourierLive,
  FarmBox,
  FreeDelivery,
  FulfilmentToggle,
  GroupOrder,
  OrderReceipt,
  PromoTicket,
  RateOrder,
  ReorderRail,
  ReserveTable,
  RestaurantTile,
  ScheduleLater,
} from "@/components/application/food/food-order";
import {
  BakeTimer,
  BakeryStats,
  CakeOrder,
  ChefProfile,
  CookMode,
  GelatoStack,
  GroceryList,
  KitchenTimers,
  MealPlan,
  RecipeHero,
  ServingScaler,
  SteakDoneness,
  SupperClub,
} from "@/components/application/food/food-kitchen";

const SECTION_IDS = FOOD_NAV.map((item) => item.id);

export default function FoodPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Food & Drink" title="54 food and drink cards that look good enough to eat">
          Menus, coffee, cocktails, delivery and home cooking. Photos are shot high-key so they sit calmly on the light theme, and the text sits on frosted panels instead of dark overlays. Every caption names the Disney principle behind its motion.
        </FxHeader>

        <FxSection id="food-menu" range="01–14" title="Menu and dishes" note="Each card shows one part of the menu. A long-table brunch. A burger you build layer by layer. A dish of the day. A pizza sold by the slice. An omakase course menu. Filtered-out dishes dim.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={1} name="Long-table brunch · 21:9" motion="Staging · secondary action" className="md:col-span-2 xl:col-span-12"><BrunchTable /></FxTile>
            <FxTile n={2} name="Build a burger · 1:1" motion="Squash & stretch" className="xl:col-span-4"><BurgerBuilder /></FxTile>
            <FxTile n={3} name="Dish of the day · 4:5" motion="Secondary action" className="xl:col-span-4"><DishOfTheDay /></FxTile>
            <FxTile n={5} name="By the slice · 1:1" motion="Slow in / out" className="xl:col-span-4"><PizzaSlices /></FxTile>
            <FxTile n={4} name="Omakase · split" motion="Pose to pose" className="md:col-span-2 xl:col-span-8"><Omakase /></FxTile>
            <FxTile n={6} name="Poke builder" motion="Follow-through" className="xl:col-span-4"><PokeBuilder /></FxTile>
            <FxTile n={7} name="Ramen heat · 3:4" motion="Exaggeration" className="xl:col-span-4"><RamenHeat /></FxTile>
            <FxTile n={8} name="Taco Tuesday · 3:2 split" motion="Exaggeration · timing" className="md:col-span-2 xl:col-span-8"><TacoTuesday /></FxTile>
            <FxTile n={9} name="Pancake stack · 4:5" motion="Squash & stretch · follow-through" className="xl:col-span-4"><PancakeStack /></FxTile>
            <FxTile n={10} name="Fresh batch · 3:2" motion="Timing" className="xl:col-span-4"><FreshBatch /></FxTile>
            <FxTile n={11} name="Typeset menu · filter" motion="Staging" className="xl:col-span-4"><TypesetMenu /></FxTile>
            <FxTile n={12} name="Allergen check" motion="Anticipation · exaggeration" className="xl:col-span-4"><AllergenCheck /></FxTile>
            <FxTile n={13} name="Nutrition facts" motion="Timing" className="xl:col-span-4"><NutritionFacts /></FxTile>
            <FxTile n={14} name="Dim sum · 1:1" motion="Squash & stretch" className="xl:col-span-4"><DumplingCount /></FxTile>
          </div>
        </FxSection>

        <FxSection id="food-drinks" range="15–28" title="Coffee, bar and drinks" note="Liquids move with weight. A cup fills to its size. Foam overshoots as it pours. Bubbles move out of sync. A blender winds up before it runs. A whisk keeps tempo. A caffeine level moves, then settles.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={15} name="Your usual · 4:5" motion="Slow in / out" className="xl:col-span-4"><YourUsual /></FxTile>
            <div className="grid content-start gap-6 xl:col-span-5">
              <FxTile n={16} name="Stamp card · CR80" motion="Squash & stretch"><StampCard /></FxTile>
              <FxTile n={25} name="Brew ratio" motion="Timing"><BrewRatio /></FxTile>
            </div>
            <FxTile n={17} name="Iced story · 9:16" motion="Secondary action · anticipation" className="xl:col-span-3"><IcedStory /></FxTile>
            <FxTile n={19} name="Wine pairing · 16:9" motion="Pose to pose" className="md:col-span-2 xl:col-span-8"><WinePairing /></FxTile>
            <FxTile n={18} name="Aperitivo hour · 3:4" motion="Secondary action" className="xl:col-span-4"><AperitivoHour /></FxTile>
            <FxTile n={20} name="Smoothie blender · 2:3" motion="Anticipation" className="xl:col-span-4"><SmoothieBlender /></FxTile>
            <FxTile n={21} name="Matcha ritual · 1:1" motion="Timing" className="xl:col-span-4"><MatchaRitual /></FxTile>
            <FxTile n={22} name="Lemonade · 4:5 · sweetness" motion="Solid drawing" className="xl:col-span-4"><LemonadeStand /></FxTile>
            <FxTile n={23} name="Tasting flight · split" motion="Follow-through" className="md:col-span-2 xl:col-span-7"><BeerFlight /></FxTile>
            <FxTile n={24} name="Single origin · radar" motion="Slow in / out" className="xl:col-span-5"><SingleOrigin /></FxTile>
            <FxTile n={26} name="Steep timer · split" motion="Timing (linear)" className="md:col-span-2 xl:col-span-7"><SteepTimer /></FxTile>
            <FxTile n={27} name="Cocktail spec · receipt" motion="Overlapping action" className="xl:col-span-5"><CocktailSpec /></FxTile>
            <FxTile n={28} name="Caffeine tracker" motion="Follow-through" className="md:col-span-2 xl:col-span-12 xl:max-w-xl"><CaffeineTracker /></FxTile>
          </div>
        </FxSection>

        <FxSection id="food-order" range="29–41" title="Ordering and delivery" note="Money changes hands here, so motion shows state. A courier follows a curved route. A cart closes the gap after a swipe. A scooter waits at the free-delivery line. A booking flips into a ticket. A receipt prints line by line.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={29} name="Courier live · map" motion="Arcs · timing" className="md:col-span-2 xl:col-span-8"><CourierLive /></FxTile>
            <div className="grid content-start gap-6 xl:col-span-4">
              <FxTile n={31} name="Free delivery" motion="Anticipation · exaggeration"><FreeDelivery /></FxTile>
              <FxTile n={36} name="Pickup or delivery" motion="Pose to pose"><FulfilmentToggle /></FxTile>
            </div>
            <FxTile n={30} name="Your bag · remove" motion="Follow-through" className="xl:col-span-4"><CartLines /></FxTile>
            <FxTile n={32} name="Reserve · flip" motion="Staging" className="xl:col-span-4"><ReserveTable /></FxTile>
            <FxTile n={37} name="Restaurant tile · 1:1 · hover" motion="Staging" className="xl:col-span-4"><RestaurantTile /></FxTile>
            <FxTile n={33} name="Rate your order" motion="Squash & stretch" className="xl:col-span-4"><RateOrder /></FxTile>
            <FxTile n={34} name="Group order · live" motion="Overlapping action" className="xl:col-span-4"><GroupOrder /></FxTile>
            <div className="grid content-start gap-6 xl:col-span-4">
              <FxTile n={35} name="Promo ticket · hold" motion="Anticipation"><PromoTicket /></FxTile>
              <FxTile n={38} name="Schedule for later" motion="Arcs"><ScheduleLater /></FxTile>
            </div>
            <FxTile n={39} name="Order again" motion="Overlapping action" className="xl:col-span-4"><ReorderRail /></FxTile>
            <FxTile n={40} name="Farm box · split" motion="Follow-through" className="md:col-span-2 xl:col-span-5"><FarmBox /></FxTile>
            <FxTile n={41} name="Receipt · print" motion="Timing (steps)" className="xl:col-span-3"><OrderReceipt /></FxTile>
          </div>
        </FxSection>

        <FxSection id="food-kitchen" range="42–54" title="Recipes and the kitchen" note="Cooking depends on timing. Steps slide in by direction. Quantities update when you scale a recipe. Timers ring when done. A loaf's oven glow breathes. Scoops land on a cone. A supper club is lit by string lights.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={42} name="Recipe hero · 16:9" motion="Staging" className="md:col-span-2 xl:col-span-8"><RecipeHero /></FxTile>
            <FxTile n={43} name="Serving scaler" motion="Follow-through" className="xl:col-span-4"><ServingScaler /></FxTile>
            <FxTile n={44} name="Cook mode · 4:5" motion="Pose to pose" className="xl:col-span-4"><CookMode /></FxTile>
            <FxTile n={45} name="Kitchen timers" motion="Timing · exaggeration" className="xl:col-span-4"><KitchenTimers /></FxTile>
            <FxTile n={48} name="Sourdough bake · 4:5" motion="Secondary action" className="xl:col-span-4"><BakeTimer /></FxTile>
            <FxTile n={46} name="Meal plan · week" motion="Arcs" className="md:col-span-2 xl:col-span-8"><MealPlan /></FxTile>
            <FxTile n={47} name="Grocery list" motion="Squash & stretch" className="xl:col-span-4"><GroceryList /></FxTile>
            <FxTile n={49} name="Chef profile · 3:4" motion="Overlapping action" className="xl:col-span-4"><ChefProfile /></FxTile>
            <FxTile n={50} name="Cake order" motion="Solid drawing" className="xl:col-span-4"><CakeOrder /></FxTile>
            <FxTile n={51} name="Gelato · 9:16" motion="Squash & stretch · arcs" className="xl:col-span-4"><GelatoStack /></FxTile>
            <FxTile n={52} name="Doneness · split" motion="Slow in / out" className="md:col-span-2 xl:col-span-6"><SteakDoneness /></FxTile>
            <FxTile n={53} name="Bakery stats · wide" motion="Exaggeration" className="md:col-span-2 xl:col-span-6"><BakeryStats /></FxTile>
            <FxTile n={54} name="Supper club · 21:9" motion="Secondary action" className="md:col-span-2 xl:col-span-12"><SupperClub /></FxTile>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
