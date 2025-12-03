import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

export default function SettingsScreen({ navigation }) {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    wifiOnly: true,
    autoSync: true,
    location: true,
    biometrics: false,
    analytics: true,
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const settingsSections = [
    {
      title: 'Général',
      icon: 'settings',
      items: [
        {
          key: 'notifications',
          title: 'Notifications',
          description: 'Activer les notifications push',
          icon: 'notifications',
          type: 'switch',
          color: '#FF9800',
        },
        {
          key: 'darkMode',
          title: 'Mode sombre',
          description: 'Passer à l\'interface sombre',
          icon: 'moon',
          type: 'switch',
          color: '#2c3e50',
        },
        {
          key: 'language',
          title: 'Langue',
          description: 'Français',
          icon: 'language',
          type: 'navigate',
          color: '#2196F3',
        },
      ],
    },
    {
      title: 'Compte',
      icon: 'person',
      items: [
        {
          key: 'privacy',
          title: 'Confidentialité',
          description: 'Gérer vos données personnelles',
          icon: 'lock-closed',
          type: 'navigate',
          color: '#4CAF50',
        },
        {
          key: 'security',
          title: 'Sécurité',
          description: 'Options de sécurité du compte',
          icon: 'shield-checkmark',
          type: 'navigate',
          color: '#F44336',
        },
        {
          key: 'subscription',
          title: 'Abonnement',
          description: 'Gérer votre abonnement',
          icon: 'card',
          type: 'navigate',
          color: '#9C27B0',
        },
      ],
    },
    {
      title: 'Application',
      icon: 'apps',
      items: [
        {
          key: 'wifiOnly',
          title: 'Wi-Fi uniquement',
          description: 'Télécharger uniquement en Wi-Fi',
          icon: 'wifi',
          type: 'switch',
          color: '#2196F3',
        },
        {
          key: 'autoSync',
          title: 'Synchronisation auto',
          description: 'Synchroniser automatiquement',
          icon: 'sync',
          type: 'switch',
          color: '#4CAF50',
        },
        {
          key: 'location',
          title: 'Localisation',
          description: 'Utiliser ma position',
          icon: 'location',
          type: 'switch',
          color: '#FF9800',
        },
        {
          key: 'biometrics',
          title: 'Biométrie',
          description: 'Déverrouillage biométrique',
          icon: 'finger-print',
          type: 'switch',
          color: '#9C27B0',
        },
      ],
    },
    {
      title: 'Support',
      icon: 'help-circle',
      items: [
        {
          key: 'help',
          title: 'Centre d\'aide',
          description: 'Trouver des réponses',
          icon: 'help',
          type: 'navigate',
          color: '#2196F3',
        },
        {
          key: 'contact',
          title: 'Nous contacter',
          description: 'Support technique',
          icon: 'chatbubbles',
          type: 'navigate',
          color: '#4CAF50',
        },
        {
          key: 'about',
          title: 'À propos',
          description: 'Version 1.0.0',
          icon: 'information-circle',
          type: 'navigate',
          color: '#7f8c8d',
        },
      ],
    },
  ];

  const handleAction = (actionKey) => {
    switch(actionKey) {
      case 'clearCache':
        Alert.alert(
          'Vider le cache',
          'Êtes-vous sûr de vouloir vider le cache ?',
          [
            { text: 'Annuler', style: 'cancel' },
            { 
              text: 'Vider', 
              style: 'destructive',
              onPress: () => Alert.alert('Succès', 'Cache vidé avec succès')
            }
          ]
        );
        break;
      default:
        Alert.alert('Navigation', `Navigation vers ${actionKey}`);
        break;
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Déconnexion', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Déconnexion', 'Vous avez été déconnecté avec succès');
            // Ici vous ajouteriez la logique de déconnexion réelle
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="settings" size={40} color="#fff" />
        <Text style={styles.headerTitle}>Paramètres</Text>
        <Text style={styles.headerSubtitle}>Personnalisez votre expérience</Text>
      </View>

      {/* Sections de paramètres */}
      {settingsSections.map((section, sectionIndex) => (
        <View key={sectionIndex} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name={section.icon} size={24} color="#007AFF" />
            <Text style={styles.sectionTitle}>{section.title}</Text>
          </View>
          
          <View style={styles.sectionContent}>
            {section.items.map((item, itemIndex) => (
              <View key={itemIndex}>
                <View style={styles.settingItem}>
                  <View style={styles.settingLeft}>
                    <View style={[styles.iconContainer, { backgroundColor: `${item.color}20` }]}>
                      <Ionicons name={item.icon} size={22} color={item.color} />
                    </View>
                    <View style={styles.textContainer}>
                      <Text style={styles.settingTitle}>{item.title}</Text>
                      <Text style={styles.settingDescription}>{item.description}</Text>
                    </View>
                  </View>
                  
                  {item.type === 'switch' ? (
                    <Switch
                      value={settings[item.key]}
                      onValueChange={() => toggleSetting(item.key)}
                      trackColor={{ false: '#767577', true: `${item.color}80` }}
                      thumbColor={settings[item.key] ? item.color : '#f4f3f4'}
                    />
                  ) : (
                    <TouchableOpacity onPress={() => handleAction(item.key)}>
                      <Ionicons name="chevron-forward" size={20} color="#bdc3c7" />
                    </TouchableOpacity>
                  )}
                </View>
                
                {itemIndex < section.items.length - 1 && (
                  <View style={styles.itemDivider} />
                )}
              </View>
            ))}
          </View>
        </View>
      ))}

      {/* Bouton de déconnexion */}
      <TouchableOpacity 
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Ionicons name="log-out" size={24} color="#FF3B30" />
        <Text style={styles.logoutText}>Déconnexion</Text>
      </TouchableOpacity>

      {/* Version et informations */}
      <View style={styles.footer}>
        <View style={styles.versionInfo}>
          <FontAwesome5 name="react" size={24} color="#61DAFB" />
          <Text style={styles.appName}>Drawer App</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>
        
        <Text style={styles.copyright}>© 2024 Tous droits réservés</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  header: {
    backgroundColor: '#007AFF',
    paddingTop: 40,
    paddingBottom: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 5,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginLeft: 10,
  },
  sectionContent: {
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 3,
  },
  settingDescription: {
    fontSize: 13,
    color: '#7f8c8d',
  },
  itemDivider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginLeft: 79, // 44 + 15 + 20 (icon width + margin + padding)
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 10,
    paddingVertical: 18,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  logoutText: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  versionInfo: {
    alignItems: 'center',
    marginBottom: 20,
  },
  appName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 10,
    marginBottom: 5,
  },
  version: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  copyright: {
    fontSize: 12,
    color: '#bdc3c7',
  },
});