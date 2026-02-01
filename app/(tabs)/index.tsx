import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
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
} from 'react-native';
import Animated, { FadeInDown, FadeInRight, FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

// Premium Color Palette - Modern & Vibrant
const COLORS = {
  primary: '#6C5CE7',      // Vibrant Purple
  secondary: '#A29BFE',    // Soft Purple
  accent: '#FD79A8',       // Pink Accent
  dark: '#2D3436',         // Deep Dark
  background: '#FAFAFA',   // Soft White
  white: '#FFFFFF',
  gray: '#636E72',
  lightGray: '#DFE6E9',
  success: '#00B894',
  gradient1: '#6C5CE7',
  gradient2: '#A29BFE',
};

export default function Home() {
  const [selectedService, setSelectedService] = useState(0);

  const services = [
    {
      id: 1,
      icon: 'bed-outline',
      title: 'Luxury Rooms',
      description: 'Premium accommodation',
      color: '#6C5CE7',
    },
    {
      id: 2,
      icon: 'restaurant-outline',
      title: 'Fine Dining',
      description: 'World-class cuisine',
      color: '#FD79A8',
    },
    {
      id: 3,
      icon: 'water-outline',
      title: 'Pool & Spa',
      description: 'Relaxation paradise',
      color: '#00B894',
    },
    {
      id: 4,
      icon: 'fitness-outline',
      title: 'Wellness',
      description: 'Health & fitness',
      color: '#FDCB6E',
    },
  ];

  const popularRooms = [
    {
      id: 1,
      name: 'Deluxe Ocean View',
      price: 4500,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd',
      rating: 4.9,
    },
    {
      id: 2,
      name: 'Premium Suite',
      price: 6800,
      image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843',
      rating: 4.8,
    },
    {
      id: 3,
      name: 'Royal Villa',
      price: 9500,
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a',
      rating: 5.0,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Premium Header with Gradient */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.brandSubtext}>Welcome to</Text>
            <Text style={styles.brandName}>Phuwadet Resort</Text>
            <Text style={styles.tagline}>Your Luxury Escape Awaits</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={28} color={COLORS.white} />
            <View style={styles.notificationBadge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Premium Search Bar */}
        <Animated.View
          entering={FadeInDown.delay(100).springify()}
          style={styles.searchSection}
        >
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={22} color={COLORS.gray} />
            <TextInput
              placeholder="Search rooms, services..."
              placeholderTextColor={COLORS.gray}
              style={styles.searchInput}
            />
            <TouchableOpacity style={styles.filterButton}>
              <Ionicons name="options-outline" size={20} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Services Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Services</Text>
          <View style={styles.servicesGrid}>
            {services.map((service, index) => (
              <Animated.View
                key={service.id}
                entering={FadeInUp.delay(200 + index * 100).springify()}
              >
                <TouchableOpacity
                  style={[
                    styles.serviceCard,
                    { backgroundColor: service.color + '15' },
                  ]}
                  onPress={() => setSelectedService(index)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.iconContainer, { backgroundColor: service.color }]}>
                    <Ionicons name={service.icon as any} size={28} color={COLORS.white} />
                  </View>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                  <Text style={styles.serviceDesc}>{service.description}</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* Featured Offer Banner */}
        <Animated.View
          entering={FadeInRight.delay(400).springify()}
          style={styles.section}
        >
          <View style={styles.offerBanner}>
            <View style={styles.offerContent}>
              <View style={styles.offerBadge}>
                <Text style={styles.offerBadgeText}>SPECIAL OFFER</Text>
              </View>
              <Text style={styles.offerTitle}>Save up to 30%</Text>
              <Text style={styles.offerSubtitle}>Book 3 nights or more</Text>
              <TouchableOpacity style={styles.offerButton}>
                <Text style={styles.offerButtonText}>Book Now</Text>
                <Ionicons name="arrow-forward" size={16} color={COLORS.white} />
              </TouchableOpacity>
            </View>
            <View style={styles.offerImageContainer}>
              <Ionicons name="gift-outline" size={80} color={COLORS.accent} style={styles.offerIcon} />
            </View>
          </View>
        </Animated.View>

        {/* Popular Rooms */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Rooms</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.roomsScroll}
            decelerationRate="fast"
            snapToInterval={width * 0.75 + 16}
          >
            {popularRooms.map((room, index) => (
              <Animated.View
                key={room.id}
                entering={FadeInRight.delay(500 + index * 100).springify()}
                style={styles.roomCard}
              >
                <Image
                  source={{ uri: room.image }}
                  style={styles.roomImage}
                />
                <View style={styles.roomOverlay}>
                  <TouchableOpacity style={styles.favoriteButton}>
                    <Ionicons name="heart-outline" size={24} color={COLORS.white} />
                  </TouchableOpacity>
                  <View style={styles.ratingBadge}>
                    <Ionicons name="star" size={14} color="#FFD700" />
                    <Text style={styles.ratingText}>{room.rating}</Text>
                  </View>
                </View>
                <View style={styles.roomInfo}>
                  <Text style={styles.roomName}>{room.name}</Text>
                  <View style={styles.roomPriceRow}>
                    <Text style={styles.roomPrice}>฿{room.price.toLocaleString()}</Text>
                    <Text style={styles.perNight}>/night</Text>
                  </View>
                  <TouchableOpacity style={styles.bookButton}>
                    <Text style={styles.bookButtonText}>Book Now</Text>
                  </TouchableOpacity>
                </View>
              </Animated.View>
            ))}
          </ScrollView>
        </View>

        {/* Stats Section */}
        <Animated.View
          entering={FadeInDown.delay(800).springify()}
          style={styles.section}
        >
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Ionicons name="people" size={32} color={COLORS.primary} />
              <Text style={styles.statNumber}>50K+</Text>
              <Text style={styles.statLabel}>Happy Guests</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="star" size={32} color={COLORS.accent} />
              <Text style={styles.statNumber}>4.9</Text>
              <Text style={styles.statLabel}>Average Rating</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="trophy" size={32} color={COLORS.success} />
              <Text style={styles.statNumber}>25+</Text>
              <Text style={styles.statLabel}>Awards Won</Text>
            </View>
          </View>
        </Animated.View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  brandSubtext: {
    color: COLORS.secondary,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  brandName: {
    color: COLORS.white,
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  tagline: {
    color: COLORS.white,
    fontSize: 14,
    marginTop: 4,
    opacity: 0.9,
  },
  notificationButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: COLORS.accent,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  searchSection: {
    paddingHorizontal: 24,
    marginTop: -20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 56,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: COLORS.dark,
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    paddingHorizontal: 24,
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 16,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    width: (width - 64) / 2,
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
    alignItems: 'center',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 4,
    textAlign: 'center',
  },
  serviceDesc: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
  },
  offerBanner: {
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  offerContent: {
    flex: 1,
  },
  offerBadge: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  offerBadgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  offerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 4,
  },
  offerSubtitle: {
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.9,
    marginBottom: 16,
  },
  offerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  offerButtonText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 8,
  },
  offerImageContainer: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  offerIcon: {
    opacity: 0.3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAllText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  roomsScroll: {
    paddingRight: 24,
  },
  roomCard: {
    width: width * 0.75,
    backgroundColor: COLORS.white,
    borderRadius: 24,
    marginRight: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  roomImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  roomOverlay: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  favoriteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  ratingText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  roomInfo: {
    padding: 16,
  },
  roomName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 8,
  },
  roomPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  roomPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  perNight: {
    fontSize: 14,
    color: COLORS.gray,
    marginLeft: 4,
  },
  bookButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  bookButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  statsContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 60,
    backgroundColor: COLORS.lightGray,
  },
});
