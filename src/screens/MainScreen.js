import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  Platform,
} from 'react-native';

import {
  Feather,
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

// ============================================================
// IMAGES
// ============================================================

const IMAGES = {
  // ICON NẰM DƯỚI THANH SEARCH
  icons: {
    sport: require('../../assets/images/page 9/icon/sport.png'),
    music: require('../../assets/images/page 9/icon/music.png'),
    food: require('../../assets/images/page 9/icon/foodd.png'),
  },

  // ẢNH TRONG EVENT
  upcoming: {
    anh1: require('../../assets/images/page 9/upcoming/anh1.png'),
    anh2: require('../../assets/images/page 9/upcoming/anh2.png'),
  },

  // AVATAR TRONG EVENT
  avatars: {
    avatar1: require('../../assets/images/page 9/avatar/avatar1.png'),
    avatar2: require('../../assets/images/page 9/avatar/avatar2.png'),
    avatar3: require('../../assets/images/page 9/avatar/avatar3.png'),
  },

  // ẢNH TRONG BANNER INVITE
  invite: require('../../assets/images/page 9/invite.png'),

  // ẢNH NÚT ADD
  add: require('../../assets/images/page 9/add.png'),
  //ảnh avatar pro4
  avatar4: require('../../assets/images/page 9/avatar.png'),

};

// ============================================================
// MAIN SCREEN
// ============================================================

export default function MainScreen({ navigation }) {

  // ==========================================================
  // SIDE MENU STATE
  // ==========================================================

  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>

      {/* ======================================================
          MAIN CONTENT
      ====================================================== */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* ==================================================
            HEADER
        ================================================== */}

        <View style={styles.headerContainer}>

          {/* ================= TOP ROW ================= */}

          <View style={styles.topRow}>

            {/* =================================================
                MENU BUTTON
            ================================================= */}

            <TouchableOpacity
              style={styles.iconButton}
              activeOpacity={0.7}
              onPress={() => setMenuVisible(true)}
            >
              <Ionicons
                name="menu-outline"
                size={28}
                color="#FFFFFF"
              />
            </TouchableOpacity>

            {/* =================================================
                LOCATION
            ================================================= */}

            <View style={styles.locationContainer}>

              <View style={styles.locationRow}>

                <Text style={styles.locationTitle}>
                  Current Location
                </Text>

                <Ionicons
                  name="caret-down-sharp"
                  size={12}
                  color="#D3D3D3"
                  style={{ marginLeft: 4 }}
                />

              </View>

              <Text style={styles.locationName}>
                New York, USA
              </Text>

            </View>

            {/* =================================================
                NOTIFICATION
            ================================================= */}

            <TouchableOpacity
              style={styles.notificationButton}
              activeOpacity={0.7}
            >

              <Ionicons
                name="notifications-outline"
                size={22}
                color="#FFFFFF"
              />

              <View style={styles.badgeDot} />

            </TouchableOpacity>

          </View>

          {/* ==================================================
              SEARCH
          ================================================== */}

          <View style={styles.searchRow}>

            <View style={styles.searchBox}>

              <Feather
                name="search"
                size={20}
                color="#FFFFFF"
                style={styles.searchIcon}
              />

              <Text style={styles.searchSeparator}>
                |
              </Text>

              <TextInput
                placeholder="Search..."
                placeholderTextColor="#A3A7FF"
                style={styles.searchInput}
              />

            </View>

            {/* FILTER */}

            <TouchableOpacity
              style={styles.filterButton}
              activeOpacity={0.7}
            >

              <MaterialCommunityIcons
                name="tune-vertical"
                size={18}
                color="#FFFFFF"
              />

              <Text style={styles.filterText}>
                Filters
              </Text>

            </TouchableOpacity>

          </View>

          {/* ==================================================
              CATEGORY ICONS
          ================================================== */}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >

            {/* ================= SPORTS ================= */}

            <TouchableOpacity
              style={[
                styles.categoryChip,
                {
                  backgroundColor: '#F0635A',
                },
              ]}
              activeOpacity={0.8}
            >

              <Image
                source={IMAGES.icons.sport}
                style={styles.categoryIcon}
              />

              <Text style={styles.categoryText}>
                Sports
              </Text>

            </TouchableOpacity>

            {/* ================= MUSIC ================= */}

            <TouchableOpacity
              style={[
                styles.categoryChip,
                {
                  backgroundColor: '#F5A623',
                },
              ]}
              activeOpacity={0.8}
            >

              <Image
                source={IMAGES.icons.music}
                style={styles.categoryIcon}
              />

              <Text style={styles.categoryText}>
                Music
              </Text>

            </TouchableOpacity>

            {/* ================= FOOD ================= */}

            <TouchableOpacity
              style={[
                styles.categoryChip,
                {
                  backgroundColor: '#29D697',
                },
              ]}
              activeOpacity={0.8}
            >

              <Image
                source={IMAGES.icons.food}
                style={styles.categoryIcon}
              />

              <Text style={styles.categoryText}>
                Food
              </Text>

            </TouchableOpacity>

          </ScrollView>

        </View>

        {/* ==================================================
            UPCOMING EVENTS
        ================================================== */}

        <View style={styles.sectionHeader}>

          <Text style={styles.sectionTitle}>
            Upcoming Events
          </Text>

          <TouchableOpacity
            style={styles.seeAllRow}
            activeOpacity={0.7}
          >

            <Text style={styles.seeAllText}>
              See All
            </Text>

            <Ionicons
              name="caret-forward"
              size={12}
              color="#747688"
            />

          </TouchableOpacity>

        </View>

        {/* ==================================================
            EVENT CARDS
        ================================================== */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.eventsScrollView}
        >

          {/* ==================================================
              EVENT 1
          ================================================== */}

          <TouchableOpacity
            style={styles.eventCard}
            activeOpacity={0.9}
          >

            <View style={styles.cardImageContainer}>

              <Image
                source={IMAGES.upcoming.anh1}
                style={styles.cardImage}
              />

              {/* DATE */}

              <View style={styles.dateBadge}>

                <Text style={styles.dateDay}>
                  10
                </Text>

                <Text style={styles.dateMonth}>
                  JUNE
                </Text>

              </View>

              {/* BOOKMARK */}

              <TouchableOpacity
                style={styles.bookmarkBadge}
                activeOpacity={0.8}
              >

                <Ionicons
                  name="bookmark"
                  size={16}
                  color="#EB5757"
                />

              </TouchableOpacity>

            </View>

            {/* TITLE */}

            <Text
              style={styles.eventTitle}
              numberOfLines={1}
            >
              International Band Mu...
            </Text>

            {/* AVATARS */}

            <View style={styles.attendeesRow}>

              <View style={styles.avatarGroup}>

                <Image
                  source={IMAGES.avatars.avatar1}
                  style={styles.avatar}
                />

                <Image
                  source={IMAGES.avatars.avatar2}
                  style={[
                    styles.avatar,
                    {
                      marginLeft: -8,
                    },
                  ]}
                />

                <Image
                  source={IMAGES.avatars.avatar3}
                  style={[
                    styles.avatar,
                    {
                      marginLeft: -8,
                    },
                  ]}
                />

              </View>

              <Text style={styles.attendeesText}>
                +20 Going
              </Text>

            </View>

            {/* LOCATION */}

            <View style={styles.locationRowCard}>

              <Ionicons
                name="location"
                size={14}
                color="#747688"
              />

              <Text
                style={styles.locationCardText}
                numberOfLines={1}
              >
                36 Guild Street London, UK
              </Text>

            </View>

          </TouchableOpacity>

          {/* ==================================================
              EVENT 2
          ================================================== */}

          <TouchableOpacity
            style={styles.eventCard}
            activeOpacity={0.9}
          >

            <View style={styles.cardImageContainer}>

              <Image
                source={IMAGES.upcoming.anh2}
                style={styles.cardImage}
              />

              {/* DATE */}

              <View style={styles.dateBadge}>

                <Text style={styles.dateDay}>
                  10
                </Text>

                <Text style={styles.dateMonth}>
                  JUNE
                </Text>

              </View>

              {/* BOOKMARK */}

              <TouchableOpacity
                style={styles.bookmarkBadge}
                activeOpacity={0.8}
              >

                <Ionicons
                  name="bookmark"
                  size={16}
                  color="#5669FF"
                />

              </TouchableOpacity>

            </View>

            {/* TITLE */}

            <Text
              style={styles.eventTitle}
              numberOfLines={1}
            >
              Jo Malone London's...
            </Text>

            {/* AVATARS */}

            <View style={styles.attendeesRow}>

              <View style={styles.avatarGroup}>

                <Image
                  source={IMAGES.avatars.avatar2}
                  style={styles.avatar}
                />

                <Image
                  source={IMAGES.avatars.avatar3}
                  style={[
                    styles.avatar,
                    {
                      marginLeft: -8,
                    },
                  ]}
                />

                <Image
                  source={IMAGES.avatars.avatar1}
                  style={[
                    styles.avatar,
                    {
                      marginLeft: -8,
                    },
                  ]}
                />

              </View>

              <Text style={styles.attendeesText}>
                +20 Going
              </Text>

            </View>

            {/* LOCATION */}

            <View style={styles.locationRowCard}>

              <Ionicons
                name="location"
                size={14}
                color="#747688"
              />

              <Text
                style={styles.locationCardText}
                numberOfLines={1}
              >
                Radius Gallery
              </Text>

            </View>

          </TouchableOpacity>

        </ScrollView>

        {/* ==================================================
            INVITE BANNER
        ================================================== */}

        <View style={styles.inviteBanner}>

          <View style={styles.inviteContent}>

            <Text style={styles.inviteTitle}>
              Invite your friends
            </Text>

            <Text style={styles.inviteSubTitle}>
              Get $20 for ticket
            </Text>

            <TouchableOpacity
              style={styles.inviteButton}
              activeOpacity={0.8}
            >

              <Text style={styles.inviteBtnText}>
                INVITE
              </Text>

            </TouchableOpacity>

          </View>

          <Image
            source={IMAGES.invite}
            style={styles.inviteImage}
            resizeMode="contain"
          />

        </View>

        {/* ==================================================
            NEARBY YOU
        ================================================== */}

        <View style={styles.sectionHeader}>

          <Text style={styles.sectionTitle}>
            Nearby You
          </Text>

          <TouchableOpacity
            style={styles.seeAllRow}
            activeOpacity={0.7}
          >

            <Text style={styles.seeAllText}>
              See All
            </Text>

            <Ionicons
              name="caret-forward"
              size={12}
              color="#747688"
            />

          </TouchableOpacity>

        </View>

        <View style={styles.nearbyPlaceholder} />

      </ScrollView>

      {/* ==================================================
          BOTTOM NAVIGATION
      ================================================== */}

      <View style={styles.bottomBar}>

        {/* ================= EXPLORE ================= */}

        <TouchableOpacity
          style={styles.tabItem}
          activeOpacity={0.7}
        >

          <Ionicons
            name="compass"
            size={25}
            color="#5669FF"
          />

          <Text
            style={[
              styles.tabText,
              {
                color: '#5669FF',
              },
            ]}
          >
            Explore
          </Text>

        </TouchableOpacity>

        {/* ================= EVENTS ================= */}

        <TouchableOpacity
          style={styles.tabItem}
          activeOpacity={0.7}
        >

          <Ionicons
            name="calendar-outline"
            size={25}
            color="#D1D1D8"
          />

          <Text style={styles.tabText}>
            Events
          </Text>

        </TouchableOpacity>

        {/* ================= ADD ================= */}

        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.85}
        >

          <Image
            source={IMAGES.add}
            style={styles.addImage}
            resizeMode="contain"
          />

        </TouchableOpacity>

        {/* ================= MAP ================= */}

        <TouchableOpacity
          style={styles.tabItem}
          activeOpacity={0.7}
        >

          <Ionicons
            name="location"
            size={25}
            color="#D1D1D8"
          />

          <Text style={styles.tabText}>
            Map
          </Text>

        </TouchableOpacity>

        {/* ================= PROFILE ================= */}

        <TouchableOpacity
          style={styles.tabItem}
          activeOpacity={0.7}
        >

          <Ionicons
            name="person"
            size={25}
            color="#D1D1D8"
          />

          <Text style={styles.tabText}>
            Profile
          </Text>

        </TouchableOpacity>

      </View>

      {/* ==================================================
          SIDE DRAWER
      ================================================== */}

      {menuVisible && (

        <View style={styles.drawerOverlay}>

          {/* ==================================================
              BACKDROP
          ================================================== */}

          <TouchableOpacity
            style={styles.drawerBackdrop}
            activeOpacity={1}
            onPress={() => setMenuVisible(false)}
          />

          {/* ==================================================
              DRAWER
          ================================================== */}

          <View style={styles.drawer}>

            {/* =================================================
                PROFILE
            ================================================= */}

            <View style={styles.drawerProfile}>

              <Image
                source={IMAGES.avatar4}
                style={styles.drawerAvatar}
              />

              <Text style={styles.drawerName}>
                Ashfak Sayem
              </Text>

            </View>

            {/* =================================================
                MENU ITEMS
            ================================================= */}

            <View style={styles.drawerMenu}>

              {/* ================= MY PROFILE ================= */}

              <TouchableOpacity
                style={styles.drawerItem}
                activeOpacity={0.7}
                onPress={() => setMenuVisible(false)}
              >

                <Ionicons
                  name="person-outline"
                  size={19}
                  color="#777777"
                  style={styles.drawerIcon}
                />

                <Text style={styles.drawerItemText}>
                  My Profile
                </Text>

              </TouchableOpacity>

              {/* ================= MESSAGE ================= */}

              <TouchableOpacity
                style={styles.drawerItem}
                activeOpacity={0.7}
                onPress={() => setMenuVisible(false)}
              >

                <View style={styles.drawerIconContainer}>

                  <Ionicons
                    name="chatbubble-outline"
                    size={19}
                    color="#777777"
                  />

                  <View style={styles.messageBadge}>

                    <Text style={styles.messageBadgeText}>
                      3
                    </Text>

                  </View>

                </View>

                <Text style={styles.drawerItemText}>
                  Message
                </Text>

              </TouchableOpacity>

              {/* ================= CALENDER ================= */}

              <TouchableOpacity
                style={styles.drawerItem}
                activeOpacity={0.7}
                onPress={() => setMenuVisible(false)}
              >

                <Ionicons
                  name="calendar-outline"
                  size={19}
                  color="#777777"
                  style={styles.drawerIcon}
                />

                <Text style={styles.drawerItemText}>
                  Calender
                </Text>

              </TouchableOpacity>

              {/* ================= BOOKMARK ================= */}

              <TouchableOpacity
                style={styles.drawerItem}
                activeOpacity={0.7}
                onPress={() => setMenuVisible(false)}
              >

                <Ionicons
                  name="bookmark-outline"
                  size={19}
                  color="#777777"
                  style={styles.drawerIcon}
                />

                <Text style={styles.drawerItemText}>
                  Bookmark
                </Text>

              </TouchableOpacity>

              {/* ================= CONTACT US ================= */}

              <TouchableOpacity
                style={styles.drawerItem}
                activeOpacity={0.7}
                onPress={() => setMenuVisible(false)}
              >

                <Ionicons
                  name="mail-outline"
                  size={19}
                  color="#777777"
                  style={styles.drawerIcon}
                />

                <Text style={styles.drawerItemText}>
                  Contact Us
                </Text>

              </TouchableOpacity>

              {/* ================= SETTINGS ================= */}

              <TouchableOpacity
                style={styles.drawerItem}
                activeOpacity={0.7}
                onPress={() => setMenuVisible(false)}
              >

                <Ionicons
                  name="settings-outline"
                  size={19}
                  color="#777777"
                  style={styles.drawerIcon}
                />

                <Text style={styles.drawerItemText}>
                  Settings
                </Text>

              </TouchableOpacity>

              {/* ================= HELPS & FAQS ================= */}

              <TouchableOpacity
                style={styles.drawerItem}
                activeOpacity={0.7}
                onPress={() => setMenuVisible(false)}
              >

                <Ionicons
                  name="help-circle-outline"
                  size={19}
                  color="#777777"
                  style={styles.drawerIcon}
                />

                <Text style={styles.drawerItemText}>
                  Helps & FAQs
                </Text>

              </TouchableOpacity>

              {/* ================= SIGN OUT ================= */}

              <TouchableOpacity
                style={styles.drawerItem}
                activeOpacity={0.7}
                onPress={() => setMenuVisible(false)}
              >

                <Ionicons
                  name="log-out-outline"
                  size={19}
                  color="#777777"
                  style={styles.drawerIcon}
                />

                <Text style={styles.drawerItemText}>
                  Sign Out
                </Text>

              </TouchableOpacity>

            </View>

            {/* =================================================
                UPGRADE PRO
            ================================================= */}

<TouchableOpacity
  style={styles.upgradeButton}
  activeOpacity={0.8}
>
  <MaterialCommunityIcons
    name="crown"
    size={16}
    color="#00D9FF"
    style={styles.crownIcon}
  />

  <Text style={styles.upgradeText}>
    Upgrade Pro
  </Text>
</TouchableOpacity>

          </View>

        </View>

      )}

    </SafeAreaView>
  );
}

// ============================================================
// STYLES
// ============================================================

const styles = StyleSheet.create({

  // ==========================================================
  // CONTAINER
  // ==========================================================

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    paddingBottom: 110,
  },

  // ==========================================================
  // HEADER
  // ==========================================================

  headerContainer: {
    backgroundColor: '#4A43EC',

    borderBottomLeftRadius: 33,
    borderBottomRightRadius: 33,

    paddingTop:
      Platform.OS === 'android'
        ? 40
        : 10,

    paddingHorizontal: 20,

    paddingBottom: 20,
  },

  topRow: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',
  },

  iconButton: {
    padding: 4,
  },

  locationContainer: {
    alignItems: 'center',
  },

  locationRow: {
    flexDirection: 'row',

    alignItems: 'center',
  },

  locationTitle: {
    color: '#D3D3D3',

    fontSize: 12,
  },

  locationName: {
    color: '#FFFFFF',

    fontSize: 14,

    fontWeight: '600',

    marginTop: 2,
  },

  notificationButton: {
    width: 36,

    height: 36,

    borderRadius: 18,

    backgroundColor: 'rgba(255, 255, 255, 0.15)',

    justifyContent: 'center',

    alignItems: 'center',
  },

  badgeDot: {
    position: 'absolute',

    top: 8,

    right: 10,

    width: 6,

    height: 6,

    borderRadius: 3,

    backgroundColor: '#02E4C0',
  },

  // ==========================================================
  // SEARCH
  // ==========================================================

  searchRow: {
    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 18,
  },

  searchBox: {
    flex: 1,

    flexDirection: 'row',

    alignItems: 'center',

    height: 40,
  },

  searchIcon: {
    marginRight: 8,
  },

  searchSeparator: {
    color: '#A3A7FF',

    fontSize: 18,

    marginRight: 8,
  },

  searchInput: {
    flex: 1,

    color: '#FFFFFF',

    fontSize: 15,

    paddingVertical: 0,
  },

  // ==========================================================
  // FILTER
  // ==========================================================

  filterButton: {
    flexDirection: 'row',

    alignItems: 'center',

    backgroundColor: '#5D56F3',

    paddingVertical: 7,

    paddingHorizontal: 12,

    borderRadius: 20,

    marginLeft: 8,
  },

  filterText: {
    color: '#FFFFFF',

    fontSize: 12,

    marginLeft: 4,
  },

  // ==========================================================
  // CATEGORY
  // ==========================================================

  categoriesContainer: {
    marginTop: 10,

    paddingBottom: 2,

    gap: 10,
  },

  categoryChip: {
    flexDirection: 'row',

    alignItems: 'center',

    paddingVertical: 8,

    paddingHorizontal: 15,

    borderRadius: 20,

    elevation: 2,
  },

  categoryIcon: {
    width: 19,

    height: 19,

    marginRight: 7,

    resizeMode: 'contain',
  },

  categoryText: {
    color: '#FFFFFF',

    fontSize: 14,

    fontWeight: '500',
  },

  // ==========================================================
  // SECTION HEADER
  // ==========================================================

  sectionHeader: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    paddingHorizontal: 20,

    marginTop: 22,

    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 18,

    fontWeight: 'bold',

    color: '#120D26',
  },

  seeAllRow: {
    flexDirection: 'row',

    alignItems: 'center',
  },

  seeAllText: {
    fontSize: 13,

    color: '#747688',

    marginRight: 4,
  },

  // ==========================================================
  // EVENT SCROLL
  // ==========================================================

  eventsScrollView: {
    paddingLeft: 20,
  },

  // ==========================================================
  // EVENT CARD
  // ==========================================================

  eventCard: {
    width: 230,

    backgroundColor: '#FFFFFF',

    borderRadius: 18,

    padding: 10,

    marginRight: 15,

    shadowColor: '#000',

    shadowOffset: {
      width: 0,

      height: 4,
    },

    shadowOpacity: 0.06,

    shadowRadius: 10,

    elevation: 3,
  },

  cardImageContainer: {
    width: '100%',

    height: 130,

    borderRadius: 14,

    overflow: 'hidden',

    position: 'relative',
  },

  cardImage: {
    width: '100%',

    height: '100%',

    resizeMode: 'cover',
  },

  // ==========================================================
  // DATE
  // ==========================================================

  dateBadge: {
    position: 'absolute',

    top: 8,

    left: 8,

    backgroundColor: 'rgba(255, 255, 255, 0.85)',

    borderRadius: 10,

    paddingHorizontal: 8,

    paddingVertical: 4,

    alignItems: 'center',
  },

  dateDay: {
    fontSize: 14,

    fontWeight: 'bold',

    color: '#EB5757',
  },

  dateMonth: {
    fontSize: 8,

    fontWeight: 'bold',

    color: '#EB5757',
  },

  // ==========================================================
  // BOOKMARK
  // ==========================================================

  bookmarkBadge: {
    position: 'absolute',

    top: 8,

    right: 8,

    backgroundColor: '#FFFFFF',

    borderRadius: 7,

    padding: 5,
  },

  // ==========================================================
  // EVENT TEXT
  // ==========================================================

  eventTitle: {
    fontSize: 15,

    fontWeight: 'bold',

    color: '#120D26',

    marginTop: 10,
  },

  // ==========================================================
  // AVATARS
  // ==========================================================

  attendeesRow: {
    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 8,
  },

  avatarGroup: {
    flexDirection: 'row',

    alignItems: 'center',
  },

  avatar: {
    width: 24,

    height: 24,

    borderRadius: 12,

    borderWidth: 1.5,

    borderColor: '#FFFFFF',
  },

  attendeesText: {
    fontSize: 12,

    fontWeight: '600',

    color: '#3F38DD',

    marginLeft: 8,
  },

  // ==========================================================
  // LOCATION CARD
  // ==========================================================

  locationRowCard: {
    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 8,
  },

  locationCardText: {
    fontSize: 12,

    color: '#747688',

    marginLeft: 4,

    flex: 1,
  },

  // ==========================================================
  // INVITE BANNER
  // ==========================================================

  inviteBanner: {
    marginHorizontal: 20,

    marginTop: 25,

    backgroundColor: '#D6FEFF',

    borderRadius: 18,

    height: 125,

    paddingLeft: 16,

    justifyContent: 'center',

    position: 'relative',

    overflow: 'hidden',
  },

  inviteContent: {
    width: '55%',

    zIndex: 2,
  },

  inviteTitle: {
    fontSize: 17,

    fontWeight: 'bold',

    color: '#120D26',
  },

  inviteSubTitle: {
    fontSize: 13,

    color: '#484D70',

    marginTop: 4,

    marginBottom: 10,
  },

  inviteButton: {
    backgroundColor: 'rgba(0, 248, 255, 1)',

    paddingVertical: 7,

    paddingHorizontal: 18,

    borderRadius: 8,

    alignSelf: 'flex-start',
  },

  inviteBtnText: {
    color: '#FFFFFF',

    fontWeight: 'bold',

    fontSize: 12,
  },

  inviteImage: {
    position: 'absolute',

    right: -20,

    bottom: -30,

    width: 250,

    height: 150,

    zIndex: 1,
  },

  // ==========================================================
  // NEARBY
  // ==========================================================

  nearbyPlaceholder: {
    height: 100,
  },

  // ==========================================================
  // BOTTOM BAR
  // ==========================================================

  bottomBar: {
    position: 'absolute',

    bottom: 0,

    left: 0,

    right: 0,

    height: 88,

    backgroundColor: '#FFFFFF',

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-around',

    paddingHorizontal: 20,

    shadowColor: '#000',

    shadowOffset: {
      width: 0,

      height: -3,
    },

    shadowOpacity: 0.05,

    shadowRadius: 8,

    elevation: 8,

    zIndex: 20,
  },

  // ==========================================================
  // TAB ITEM
  // ==========================================================

  tabItem: {
    width: 65,

    height: 70,

    alignItems: 'center',

    justifyContent: 'center',
  },

  tabText: {
    fontSize: 13,

    color: '#D1D1D8',

    marginTop: 5,

    fontWeight: '400',
  },

  // ==========================================================
  // ADD BUTTON
  // ==========================================================

  addButton: {
    width: 72,

    height: 72,

    alignItems: 'center',

    justifyContent: 'center',

    marginTop: -38,

    zIndex: 50,

    backgroundColor: 'rgba(86, 105, 255, 1)',

    borderRadius: 36,

    shadowColor: 'rgba(86, 105, 255, 1)',

    shadowOffset: {
      width: 0,

      height: 5,
    },

    shadowOpacity: 0.70,

    shadowRadius: 25,

    elevation: 10,
  },

  // ==========================================================
  // ADD IMAGE
  // ==========================================================

  addImage: {
    width: 25,

    height: 25,

    resizeMode: 'contain',
  },

  // ==========================================================
  // SIDE DRAWER OVERLAY
  // ==========================================================

  drawerOverlay: {
    position: 'absolute',

    top: 0,

    left: 0,

    right: 0,

    bottom: 0,

    zIndex: 100,

    flexDirection: 'row',
  },

  // ==========================================================
  // DRAWER BACKDROP
  // ==========================================================

  drawerBackdrop: {
    position: 'absolute',

    top: 0,

    left: 0,

    right: 0,

    bottom: 0,

    backgroundColor: 'rgba(0, 0, 0, 0.08)',
  },

  // ==========================================================
  // DRAWER
  // ==========================================================

  drawer: {
    width: 230,

    height: '100%',

    backgroundColor: '#FFFFFF',

    paddingTop:
      Platform.OS === 'android'
        ? 30
        : 45,

    paddingHorizontal: 20,

    zIndex: 101,

    shadowColor: '#000',

    shadowOffset: {
      width: 5,

      height: 0,
    },

    shadowOpacity: 0.12,

    shadowRadius: 15,

    elevation: 15,
  },

  // ==========================================================
  // DRAWER PROFILE
  // ==========================================================

  drawerProfile: {
    alignItems: 'flex-start',

    marginTop: 0,

    marginBottom: 22,
  },

  drawerAvatar: {
    width: 48,

    height: 48,

    borderRadius: 24,

    marginBottom: 8,
  },

  drawerName: {
    fontSize: 15,

    fontWeight: '600',

    color: '#161616',
  },

  // ==========================================================
  // DRAWER MENU
  // ==========================================================

  drawerMenu: {
    width: '100%',
  },

  drawerItem: {
    height: 42,

    flexDirection: 'row',

    alignItems: 'center',

    marginBottom: 1,
  },

  drawerIcon: {
    width: 28,

    marginRight: 2,
  },

  drawerIconContainer: {
    width: 28,

    height: 24,

    justifyContent: 'center',

    alignItems: 'flex-start',

    position: 'relative',

    marginRight: 2,
  },

  drawerItemText: {
    fontSize: 13,

    color: '#252525',

    fontWeight: '400',
  },

  // ==========================================================
  // MESSAGE BADGE
  // ==========================================================

  messageBadge: {
    position: 'absolute',

    top: -4,

    right: 2,

    width: 13,

    height: 13,

    borderRadius: 7,

    backgroundColor: '#FF8A65',

    justifyContent: 'center',

    alignItems: 'center',
  },

  messageBadgeText: {
    color: '#FFFFFF',

    fontSize: 8,

    fontWeight: 'bold',
  },

  // ==========================================================
  // UPGRADE PRO
  // ==========================================================

  upgradeButton: {
    width: 108,
    height: 34,
  
    backgroundColor: '#E8FCFF',
    borderRadius: 6,
  
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  
    alignSelf: 'flex-start',
  },
  
  crownIcon: {
    marginRight: 5,
  },
  
  upgradeText: {
    color: '#00D9FF',
    fontSize: 10,
    fontWeight: '500',
  },

});