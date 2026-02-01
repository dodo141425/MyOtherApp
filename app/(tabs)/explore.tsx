import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown, FadeInRight } from "react-native-reanimated";

const { width } = Dimensions.get("window");

// Modern Vibrant Color Palette
const COLORS = {
  primary: "#6C5CE7",      // Vibrant Purple
  secondary: "#A29BFE",    // Soft Purple
  accent: "#FD79A8",       // Pink Accent
  success: "#00B894",      // Emerald Green
  warning: "#FDCB6E",      // Golden Yellow
  background: "#FAFAFA",   // Soft Background
  white: "#FFFFFF",
  dark: "#2D3436",
  gray: "#636E72",
  lightGray: "#DFE6E9",
};

const Explore = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Beach", "Mountain", "Urban", "Nature"];

  const resorts = [
    {
      id: 1,
      name: "Phuwadet Beachfront Villa",
      location: "Phuket, Thailand",
      price: 5500,
      rating: 4.9,
      reviews: 248,
      image: "https://images.unsplash.com/photo-1501117716987-c8e1ecb21043",
      tag: "Premium",
      color: COLORS.primary,
    },
    {
      id: 2,
      name: "Mountain Paradise Resort",
      location: "Chiang Mai, Thailand",
      price: 3900,
      rating: 4.8,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      tag: "Nature",
      color: COLORS.success,
    },
    {
      id: 3,
      name: "Azure Ocean Suite",
      location: "Krabi, Thailand",
      price: 6200,
      rating: 5.0,
      reviews: 321,
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      tag: "Luxury",
      color: COLORS.accent,
    },
    {
      id: 4,
      name: "Serenity Valley Lodge",
      location: "Nan, Thailand",
      price: 2800,
      rating: 4.6,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2787&auto=format&fit=crop",
      tag: "Peaceful",
      color: COLORS.warning,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Premium Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greetingText}>Discover Your Next</Text>
          <Text style={styles.userName}>Adventure 🌴</Text>
        </View>
        <TouchableOpacity style={styles.profileButton}>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=80" }}
            style={styles.profileImage}
          />
          <View style={styles.onlineDot} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search Bar with Modern Design */}
        <Animated.View
          entering={FadeInDown.delay(100).springify()}
          style={styles.searchSection}
        >
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={24} color={COLORS.gray} />
            <TextInput
              placeholder="Search destinations, hotels..."
              placeholderTextColor={COLORS.gray}
              style={styles.searchInput}
            />
            <TouchableOpacity style={styles.filterButton}>
              <Ionicons name="options-outline" size={22} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Modern Categories */}
        <Animated.View
          entering={FadeInDown.delay(200).springify()}
          style={styles.categoriesSection}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map((cat, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.categoryChip,
                  activeCategory === cat && styles.activeCategoryChip,
                ]}
                onPress={() => setActiveCategory(cat)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    activeCategory === cat && styles.activeCategoryText,
                  ]}
                >
                  {cat}
                </Text>
                {activeCategory === cat && (
                  <View style={styles.activeIndicator} />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Featured Destinations */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Destinations</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredScroll}
            decelerationRate="fast"
            snapToInterval={width * 0.8 + 20}
          >
            {resorts.slice(0, 3).map((item, index) => (
              <Animated.View
                key={item.id}
                entering={FadeInRight.delay(300 + index * 100).springify()}
              >
                <TouchableOpacity style={styles.featuredCard} activeOpacity={0.9}>
                  <Image source={{ uri: item.image }} style={styles.featuredImage} />

                  {/* Gradient Overlay */}
                  <View style={styles.gradientOverlay}>
                    <View style={styles.cardHeader}>
                      <View style={[styles.tagBadge, { backgroundColor: item.color }]}>
                        <Text style={styles.tagText}>{item.tag}</Text>
                      </View>
                      <TouchableOpacity style={styles.favoriteButton}>
                        <Ionicons name="heart-outline" size={24} color={COLORS.white} />
                      </TouchableOpacity>
                    </View>

                    <View style={styles.cardFooter}>
                      <View>
                        <Text style={styles.featuredTitle}>{item.name}</Text>
                        <View style={styles.locationRow}>
                          <Ionicons name="location" size={16} color={COLORS.accent} />
                          <Text style={styles.featuredLocation}>{item.location}</Text>
                        </View>
                      </View>

                      <View style={styles.priceSection}>
                        <Text style={styles.featuredPrice}>฿{item.price.toLocaleString()}</Text>
                        <View style={styles.ratingBadge}>
                          <Ionicons name="star" size={14} color="#FFD700" />
                          <Text style={styles.ratingText}>{item.rating}</Text>
                        </View>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </ScrollView>
        </View>

        {/* Recommended List */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.recommendedList}>
            {resorts.map((item, index) => (
              <Animated.View
                key={`rec-${item.id}`}
                entering={FadeInDown.delay(600 + index * 100).duration(600)}
              >
                <TouchableOpacity style={styles.listCard} activeOpacity={0.8}>
                  <Image source={{ uri: item.image }} style={styles.listImage} />

                  <View style={styles.listContent}>
                    <View style={styles.listHeader}>
                      <Text style={styles.listTitle} numberOfLines={1}>
                        {item.name}
                      </Text>
                      <TouchableOpacity>
                        <Ionicons name="bookmark-outline" size={22} color={COLORS.primary} />
                      </TouchableOpacity>
                    </View>

                    <View style={styles.listLocationRow}>
                      <Ionicons name="location-sharp" size={14} color={COLORS.gray} />
                      <Text style={styles.listLocation}>{item.location}</Text>
                    </View>

                    <View style={styles.listFooter}>
                      <View style={styles.reviewContainer}>
                        <Ionicons name="star" size={14} color="#FFD700" />
                        <Text style={styles.reviewText}>
                          {item.rating} <Text style={styles.reviewCount}>({item.reviews})</Text>
                        </Text>
                      </View>
                      <Text style={styles.listPrice}>
                        ฿{item.price.toLocaleString()}
                        <Text style={styles.perNight}> /night</Text>
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* Promotional Banner */}
        <Animated.View
          entering={FadeInDown.delay(1000).springify()}
          style={styles.section}
        >
          <View style={styles.promoBanner}>
            <View style={styles.promoContent}>
              <Text style={styles.promoTitle}>Limited Time Offer!</Text>
              <Text style={styles.promoSubtitle}>Get 25% off on your first booking</Text>
              <TouchableOpacity style={styles.promoButton}>
                <Text style={styles.promoButtonText}>Claim Offer</Text>
                <Ionicons name="arrow-forward" size={18} color={COLORS.white} />
              </TouchableOpacity>
            </View>
            <View style={styles.promoIconContainer}>
              <Ionicons name="pricetag" size={80} color={COLORS.white} style={{ opacity: 0.3 }} />
            </View>
          </View>
        </Animated.View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

export default Explore;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingTop: 50,
    paddingBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  greetingText: {
    fontSize: 16,
    color: COLORS.secondary,
    fontWeight: "500",
  },
  userName: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.white,
    marginTop: 4,
  },
  profileButton: {
    position: "relative",
  },
  profileImage: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  onlineDot: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.success,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  searchSection: {
    paddingHorizontal: 24,
    marginTop: -20,
    marginBottom: 24,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 60,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 6,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: COLORS.dark,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  categoriesSection: {
    marginBottom: 24,
  },
  categoriesScroll: {
    paddingHorizontal: 24,
  },
  categoryChip: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    position: "relative",
  },
  activeCategoryChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryText: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.gray,
  },
  activeCategoryText: {
    color: COLORS.white,
  },
  activeIndicator: {
    position: "absolute",
    bottom: -2,
    left: "25%",
    right: "25%",
    height: 4,
    backgroundColor: COLORS.accent,
    borderRadius: 2,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.dark,
  },
  seeAllText: {
    fontSize: 15,
    color: COLORS.primary,
    fontWeight: "600",
  },
  featuredScroll: {
    paddingLeft: 24,
    paddingRight: 24,
  },
  featuredCard: {
    width: width * 0.8,
    height: 420,
    borderRadius: 28,
    overflow: "hidden",
    marginRight: 20,
    backgroundColor: COLORS.dark,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  featuredImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  gradientOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    padding: 20,
    justifyContent: "space-between",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tagBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  tagText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  favoriteButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  cardFooter: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    borderRadius: 20,
    padding: 16,
  },
  featuredTitle: {
    fontSize: 22,
    color: COLORS.white,
    fontWeight: "bold",
    marginBottom: 6,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  featuredLocation: {
    color: COLORS.white,
    fontSize: 14,
    marginLeft: 6,
    opacity: 0.9,
  },
  priceSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  featuredPrice: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: "bold",
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  ratingText: {
    color: COLORS.white,
    marginLeft: 6,
    fontWeight: "bold",
    fontSize: 14,
  },
  recommendedList: {
    paddingHorizontal: 24,
  },
  listCard: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: 20,
    marginBottom: 16,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  listImage: {
    width: 110,
    height: 110,
    borderRadius: 16,
  },
  listContent: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "space-between",
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  listTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: COLORS.dark,
    flex: 1,
    marginRight: 8,
  },
  listLocationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 6,
  },
  listLocation: {
    fontSize: 13,
    color: COLORS.gray,
    marginLeft: 4,
  },
  listFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  reviewContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  reviewText: {
    fontSize: 13,
    color: COLORS.dark,
    marginLeft: 6,
    fontWeight: "600",
  },
  reviewCount: {
    color: COLORS.gray,
    fontWeight: "normal",
  },
  listPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  perNight: {
    fontSize: 12,
    fontWeight: "normal",
    color: COLORS.gray,
  },
  promoBanner: {
    marginHorizontal: 24,
    backgroundColor: COLORS.accent,
    borderRadius: 24,
    padding: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    overflow: "hidden",
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  promoContent: {
    flex: 1,
  },
  promoTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.white,
    marginBottom: 6,
  },
  promoSubtitle: {
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.9,
    marginBottom: 16,
  },
  promoButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
    alignSelf: "flex-start",
  },
  promoButtonText: {
    color: COLORS.accent,
    fontSize: 15,
    fontWeight: "bold",
    marginRight: 8,
  },
  promoIconContainer: {
    width: 100,
    height: 100,
    justifyContent: "center",
    alignItems: "center",
  },
});
