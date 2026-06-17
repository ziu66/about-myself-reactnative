import React, { useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Stat {
  label: string;
  value: string;
  prefix: string;
}


interface Project {
  id: string;
  title: string;
  description: string;
  tech: string;
  color: string;
  image: any;
}

type TabId = 'projects' | 'about' | 'certifications';

// ─── Data ─────────────────────────────────────────────────────────────────────

const STATS: Stat[] = [
  { label: 'Certifications', value: '3', prefix: '🏅 : ' },
  { label: 'All-nighters', value: '∞', prefix: '🌙 : ' },
  { label: 'Coffee consumed', value: 'countless', prefix: '☕ : ' },
];

const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'But First, Coffee – Online Shop System',
    description:
      'My first development project. A full online ordering system for a local coffee shop built using NetBeans, featuring a menu, cart, and order management.',
    tech: 'Java · NetBeans · MySQL',
    color: '#1A0A00',
    image: require('../../assets/images/coffee.jpg'),
  },
  {
    id: 'p2',
    title: "Ellen's Catering Services",
    description:
      'A catering services website with event packages, food menu browsing, and online booking for a local catering business.',
    tech: 'HTML · CSS · JavaScript',
    color: '#1C1C1C',
    image: require('../../assets/images/ellens.jpg'),
  },
  {
    id: 'p3',
    title: 'Tutorly – ELC Tutoring Platform',
    description:
      'A tutoring website for ELC featuring smart recommendation system, learning profiles, and real-time progress tracking for students.',
    tech: 'React.js · Node.js · Tailwind CSS',
    color: '#1A3A1A',
    image: require('../../assets/images/tutorly.jpg'),
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

interface ProfileHeaderProps {
  onContact: () => void;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ onContact }) => (
  <View>
    {/* Banner */}
    <Image
      source={require('../../assets/images/header.jpg')}
      style={styles.banner}
      resizeMode="cover"
    />

    {/* Avatar overlapping the banner */}
    <View style={styles.avatarRow}>
      <Image
        source={require('../../assets/images/2x2.JPG')}
        style={styles.avatar}
        resizeMode="cover"
      />
    </View>

    {/* Name & bio info */}
    <View style={styles.profileInfo}>
      <View style={styles.nameRow}>
        <Text style={styles.name}>Sofia Tapongco</Text>
        <Text style={styles.verifiedBadge}>✓</Text>
      </View>
      <Text style={styles.handle}>@sofiatapongco</Text>
      <Text style={styles.bio}>
        BSIT-BA Student · UI Designer · Business Analyst · BatStateU ARASOF-Nasugbu | Beabadoobee Enthusiast 🧚‍♀️
      </Text>
      <View style={styles.metaRow}>
        <Text style={styles.metaItem}>📍 Nasugbu, Batangas </Text>
        <Text style={styles.metaItem}>🔗 github.com/ziu66</Text>
      </View>
      <Text style={styles.metaItem}>📅 Joined June 2026</Text>
        <TouchableOpacity
        style={styles.contactButton}
        onPress={onContact}
        activeOpacity={0.85}
      >
        <Text style={styles.contactButtonText}>✉️ Contact Me</Text>
      </TouchableOpacity>
      <View style={styles.followRow}>
        <Text style={styles.followCount}>
          <Text style={styles.followBold}>7</Text> Following
        </Text>
        <Text style={styles.followCount}>
          <Text style={styles.followBold}>240</Text> Followers
        </Text>
      </View>
    </View>
  </View>
);

interface StatItemProps {
  stat: Stat;
  isLast: boolean;
}

const StatItem: React.FC<StatItemProps> = ({ stat, isLast }) => (
  <View style={[styles.statItem, !isLast && styles.statItemBorder]}>
    <Text style={styles.statValue}>
      {stat.prefix ? (
        <Text style={styles.statStar}>{stat.prefix} </Text>
      ) : null}
      {stat.value}
    </Text>
    <Text style={styles.statLabel}>{stat.label}</Text>
  </View>
);

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => (
  <View style={[styles.card, { backgroundColor: project.color }]}>
    <Image source={project.image} style={styles.cardImage} />
    <Text style={styles.cardTitle}>{project.title}</Text>
    <Text style={styles.cardDescription}>{project.description}</Text>
    <View style={styles.cardTechBadge}>
      <Text style={styles.cardTechText}>{project.tech}</Text>
    </View>
  </View>
);

// ─── Main App ─────────────────────────────────────────────────────────────────

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('projects');
  const [isFollowing, setIsFollowing] = useState<boolean>(false);
  const [contactModalVisible, setContactModalVisible] = useState<boolean>(false);

  const handleContact = (): void => {
    setContactModalVisible(true);
  };

  const handleFollow = (): void => {
    setIsFollowing((prev) => !prev);
    Alert.alert(
      isFollowing ? 'Unfollowed' : 'Following!',
      isFollowing
        ? 'You unfollowed Sofia Tapongco.'
        : 'You are now following Sofia Tapongco.',
    );
  };

  const tabs: { id: TabId; label: string }[] = [
    { id: 'projects', label: 'My Projects' },
    { id: 'about', label: 'About Me' },
    { id: 'certifications', label: 'Certifications' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <ProfileHeader onContact={handleContact} />

        {/* ── Stats ── */}
        <View style={styles.statsRow}>
          {STATS.map((stat, index) => (
            <StatItem key={stat.label} stat={stat} isLast={index === STATS.length - 1} />
          ))}
        </View>


        {/* ── Tabs ── */}
        <View style={styles.tabBar}>
          {tabs.map((tab) => (
            <Pressable
              key={tab.id}
              style={styles.tabItem}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text style={[styles.tabLabel, activeTab === tab.id && styles.tabLabelActive]}>
                {tab.label}
              </Text>
              {activeTab === tab.id && <View style={styles.tabIndicator} />}
            </Pressable>
          ))}
        </View>

        {/* ── Tab Content ── */}
        <View style={styles.tabContent}>
          {activeTab === 'projects' &&
            PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}

          {activeTab === 'about' && (
            <View style={styles.aboutContainer}>
              <Text style={styles.aboutHeading}>Hello, I'm Sofia 👋</Text>
              <Text style={styles.aboutBody}>
                I'm a 3rd year BSIT-BA student who's passionate about UI designing
                and user experience. I believe that great design starts with
                understanding people — their needs, opinions, and behaviors.
              </Text>
              <Text style={styles.aboutBody}>
                In most of our projects, I take on the Business Analyst role —
                bridging the gap between users and developers. I sketch out ideas
                in Canva and Figma before anything gets built.
              </Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>🎓 School</Text>
                <Text style={styles.infoValue}>BatStateU ARASOF-Nasugbu</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>📚 Program</Text>
                <Text style={styles.infoValue}>BSIT - Business Analytics</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>📍 Location</Text>
                <Text style={styles.infoValue}>Nasugbu, Batangas</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>🎨 Tools</Text>
                <Text style={styles.infoValue}>Figma, Canva, MS Office, Google Suite</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>💼 Role</Text>
                <Text style={styles.infoValue}>Business Analyst / UI Designer</Text>
              </View>
              <View style={styles.funFactBox}>
                <Text style={styles.funFactTitle}>Fun Facts About Me</Text>
                <View style={styles.funFactGrid}>
                  {[
                    { emoji: '🎤', fact: 'Singer & band member at BatStateU' },
                    { emoji: '🍜', fact: 'Always hunting for good food (especially ramen)' },
                    { emoji: '🎵', fact: 'Music is always playing while I work' },
                    { emoji: '☕', fact: 'Runs on coffee and deadlines' },
                    { emoji: '🔍', fact: 'Perfectionist — yes, I will redo it until it\'s right' },
                  ].map((item, index) => (
                    <View key={index} style={styles.funFactCard}>
                      <Text style={styles.funFactEmoji}>{item.emoji}</Text>
                      <Text style={styles.funFactText}>{item.fact}</Text>
                    </View>
                  ))}
                </View>
             </View>
            </View>
          )}

          {activeTab === 'certifications' && (
  <View style={styles.certContainer}>
    <Text style={styles.certHeader}>🏅 My Certifications</Text>

    <View style={[styles.certCard, { borderLeftColor: '#0D47A1' }]}>
      <View style={styles.certBadgeRow}>
        <View style={[styles.certBadge, { backgroundColor: '#0D47A1' }]}>
          <Text style={styles.certBadgeText}>IT</Text>
        </View>
        <View style={styles.certTextBlock}>
          <Text style={styles.certName}>IT Specialist – Data Analytics</Text>
          <Text style={styles.certMeta}>Certiport, a Pearson VUE Business</Text>
          <Text style={styles.certExpiry}>Expires May 25, 2031</Text>
        </View>
      </View>
    </View>

    <View style={[styles.certCard, { borderLeftColor: '#1565C0' }]}>
      <View style={styles.certBadgeRow}>
        <View style={[styles.certBadge, { backgroundColor: '#1565C0' }]}>
          <Text style={styles.certBadgeText}>IT</Text>
        </View>
        <View style={styles.certTextBlock}>
          <Text style={styles.certName}>IT Specialist – Databases</Text>
          <Text style={styles.certMeta}>Certiport, a Pearson VUE Business</Text>
          <Text style={styles.certExpiry}>Expires May 14, 2030</Text>
        </View>
      </View>
    </View>

    <View style={[styles.certCard, { borderLeftColor: '#1976D2' }]}>
      <View style={styles.certBadgeRow}>
        <View style={[styles.certBadge, { backgroundColor: '#1976D2' }]}>
          <Text style={styles.certBadgeText}>IT</Text>
        </View>
        <View style={styles.certTextBlock}>
          <Text style={styles.certName}>IT Specialist – Device Configuration & Management</Text>
          <Text style={styles.certMeta}>Certiport, a Pearson VUE Business</Text>
          <Text style={styles.certExpiry}>Expires Dec 15, 2030</Text>
        </View>
      </View>
    </View>

</View>
        )}
        </View>
      </ScrollView>

      {/* ── Contact Modal ── */}
      <Modal
        visible={contactModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setContactModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Get in Touch</Text>
            <Text style={styles.modalSubtitle}>
              Choose how you'd like to reach Me:
            </Text>

            {[
              { icon: '📧', label: 'Email', value: 'tapongco.sofia.b@gmail.com' },
              { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/sofiatapongco' },
              { icon: '🐙', label: 'GitHub', value: 'github.com/ziu66' },
            ].map((item) => (
              <TouchableOpacity
                key={item.label}
                style={styles.contactOption}
                onPress={() => {
                  setContactModalVisible(false);
                  Alert.alert(item.label, item.value);
                }}
                activeOpacity={0.8}
              >
                <Text style={styles.contactOptionIcon}>{item.icon}</Text>
                <View>
                  <Text style={styles.contactOptionLabel}>{item.label}</Text>
                  <Text style={styles.contactOptionValue}>{item.value}</Text>
                </View>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setContactModalVisible(false)}
              activeOpacity={0.85}
            >
              <Text style={styles.modalCloseText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },

  // Header
  avatar: {
      width: 72,
      height: 72,
      borderRadius: 36,
      borderWidth: 4,
      borderColor: '#FFFFFF',
    },
  avatarInitials: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1,
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statItemBorder: {
    borderRightWidth: 1,
    borderRightColor: '#E0E0E0',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0D0D0D',
    letterSpacing: -0.3,
  },
  statStar: {
    color: '#F5A623',
    fontSize: 14,
  },
  statLabel: {
    fontSize: 11,
    color: '#AAAAAA',
    marginTop: 3,
    fontWeight: '500',
  },

    contactButton: {
    backgroundColor: '#0D0D0D',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 4,
  },
  contactButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  // Profile Header
  banner: {
    width: '100%',
    height: 120,
  },
  avatarRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    marginTop: -36,
    marginBottom: 8,
  },
  profileInfo: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  verifiedBadge: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '800',
    backgroundColor: '#1DA1F2',
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
    overflow: 'hidden',
  },
  handle: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 6,
    flexWrap: 'wrap',
  },
  metaItem: {
    fontSize: 13,
    color: '#666666',
    marginTop: 4,
  },
  followRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 10,
  },
  followCount: {
    fontSize: 13,
    color: '#666666',
  },
  followBold: {
    fontWeight: '800',
    color: '#0D0D0D',
  },

  // Tabs
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: 12,
    paddingTop: 4,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#AAAAAA',
  },
  tabLabelActive: {
    color: '#0D0D0D',
    fontWeight: '800',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    height: 3,
    width: '60%',
    backgroundColor: '#1DA1F2',
    borderRadius: 3,
  },
  tabContent: {
    paddingHorizontal: 20,
    gap: 14,
  },

  // Project Cards
  card: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 5,
    borderTopWidth: 3,
    borderTopColor: 'rgba(255,255,255,0.25)',
  },
  cardImage: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  cardDescription: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    lineHeight: 20,
    marginBottom: 14,
  },
  cardTechBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  cardTechText: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
  },

  // About Tab
  aboutContainer: {
    gap: 12,
  },
  aboutHeading: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0D0D0D',
    marginBottom: 4,
  },
  aboutBody: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  infoLabel: {
    fontSize: 14,
    color: '#999999',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0D0D0D',
  },

  // Certifications
  certBox: {
    marginTop: 16,
    backgroundColor: '#F0F7FF',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#0D47A1',
  },
  certItem: {
    gap: 2,
  },
  certName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0D0D0D',
  },
  certMeta: {
    fontSize: 12,
    color: '#888888',
  },

  // Fun Facts
  funFactBox: {
  marginTop: 16,
  },
  funFactTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0D0D0D',
    marginBottom: 12,
  },
  funFactGrid: {
    gap: 10,
  },
  funFactItem: {
    fontSize: 13,
    color: '#555555',
    lineHeight: 22,
  },
  funFactCard: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#F8F8F8',
  borderRadius: 14,
  padding: 14,
  gap: 12,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.05,
  shadowRadius: 4,
  elevation: 1,
  },
  funFactEmoji: {
    fontSize: 24,
    width: 36,
    textAlign: 'center',
  },
  funFactText: {
    flex: 1,
    fontSize: 13,
    color: '#333333',
    fontWeight: '500',
    lineHeight: 20,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    paddingBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#DDDDDD',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0D0D0D',
    marginBottom: 6,
    letterSpacing: -0.4,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 20,
  },
  contactOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    gap: 14,
  },
  contactOptionIcon: {
    fontSize: 24,
  },
  contactOptionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0D0D0D',
  },
  contactOptionValue: {
    fontSize: 12,
    color: '#888888',
    marginTop: 2,
  },
  modalCloseButton: {
    backgroundColor: '#0D0D0D',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  modalCloseText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  certContainer: {
  gap: 12,
},
certHeader: {
  fontSize: 17,
  fontWeight: '800',
  color: '#0D0D0D',
  marginBottom: 4,
},
certCard: {
  backgroundColor: '#FFFFFF',
  borderRadius: 16,
  padding: 16,
  borderLeftWidth: 4,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.07,
  shadowRadius: 8,
  elevation: 3,
},
certBadgeRow: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 14,
},
certBadge: {
  width: 48,
  height: 48,
  borderRadius: 24,
  alignItems: 'center',
  justifyContent: 'center',
},
certBadgeText: {
  color: '#FFFFFF',
  fontWeight: '800',
  fontSize: 13,
},
certTextBlock: {
  flex: 1,
  gap: 2,
},
certExpiry: {
  fontSize: 12,
  color: '#1DA1F2',
  fontWeight: '600',
  marginTop: 2,
},
});

export default App;
