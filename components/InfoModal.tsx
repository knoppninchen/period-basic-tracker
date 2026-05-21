import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Palette } from '../themes/palettes';
import { T, MessageKey } from '../i18n';

type SectionId = 'cycle' | 'colors' | 'prevention' | 'pregnancy';

const PERIOD_COLORS: { swatch: string; nameKey: MessageKey; descKey: MessageKey }[] = [
  { swatch: '#F48FB1', nameKey: 'info_color_pink', descKey: 'info_color_pink_desc' },
  { swatch: '#D32F2F', nameKey: 'info_color_bright_red', descKey: 'info_color_bright_red_desc' },
  { swatch: '#8B0000', nameKey: 'info_color_dark_red', descKey: 'info_color_dark_red_desc' },
  { swatch: '#5D2E0E', nameKey: 'info_color_brown', descKey: 'info_color_brown_desc' },
  { swatch: '#FB8C00', nameKey: 'info_color_orange', descKey: 'info_color_orange_desc' },
  { swatch: '#9E9E9E', nameKey: 'info_color_grey', descKey: 'info_color_grey_desc' },
  { swatch: '#1A1A1A', nameKey: 'info_color_black', descKey: 'info_color_black_desc' },
];

type Props = {
  visible: boolean;
  palette: Palette;
  t: T;
  onClose: () => void;
};

export default function InfoModal({ visible, palette, t, onClose }: Props) {
  const [active, setActive] = useState<SectionId>('cycle');

  const tabs: { id: SectionId; labelKey: MessageKey }[] = [
    { id: 'cycle', labelKey: 'info_tab_cycle' },
    { id: 'colors', labelKey: 'info_tab_colors' },
    { id: 'prevention', labelKey: 'info_tab_prevention' },
    { id: 'pregnancy', labelKey: 'info_tab_pregnancy' },
  ];

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: palette.background }}>
        {/* Header */}
        <View
          style={[
            styles.header,
            { borderBottomColor: palette.border, backgroundColor: palette.surface },
          ]}
        >
          <Text style={[styles.headerTitle, { color: palette.text }]}>{t('info_title')}</Text>
          <Pressable
            onPress={onClose}
            style={({ pressed }) => [styles.closeBtn, { opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={[styles.closeBtnText, { color: palette.primary }]}>✕</Text>
          </Pressable>
        </View>

        {/* Tabs */}
        <View style={[styles.tabsBar, { borderBottomColor: palette.border, backgroundColor: palette.surface }]}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsRow}
          >
            {tabs.map((tab) => {
              const isActive = tab.id === active;
              return (
                <Pressable
                  key={tab.id}
                  onPress={() => setActive(tab.id)}
                  style={({ pressed }) => [
                    styles.tab,
                    {
                      backgroundColor: isActive ? palette.primary : palette.surfaceAlt,
                      opacity: pressed ? 0.85 : 1,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: isActive ? palette.buttonText : palette.text,
                      fontWeight: '700',
                      fontSize: 13,
                    }}
                  >
                    {t(tab.labelKey)}
                  </Text>
                </Pressable>
              );
            })}
            <Text style={[styles.disclaimerInline, { color: palette.textMuted }]}>
              {t('info_disclaimer')}
            </Text>
          </ScrollView>
        </View>

        {/* Content */}
        <ScrollView contentContainerStyle={styles.content}>
          {active === 'cycle' && <CycleSection palette={palette} t={t} />}
          {active === 'colors' && <ColorsSection palette={palette} t={t} />}
          {active === 'prevention' && <PreventionSection palette={palette} t={t} />}
          {active === 'pregnancy' && <PregnancySection palette={palette} t={t} />}
          <View style={{ height: 24 }} />
        </ScrollView>
      </View>
    </Modal>
  );
}

function Paragraph({ children, palette }: { children: React.ReactNode; palette: Palette }) {
  return <Text style={[styles.p, { color: palette.text }]}>{children}</Text>;
}

function Heading({ children, palette }: { children: React.ReactNode; palette: Palette }) {
  return <Text style={[styles.h1, { color: palette.text }]}>{children}</Text>;
}

function Subheading({ children, palette }: { children: React.ReactNode; palette: Palette }) {
  return <Text style={[styles.h2, { color: palette.text }]}>{children}</Text>;
}

function BulletItem({
  palette,
  t,
  titleKey,
  bodyKey,
}: {
  palette: Palette;
  t: T;
  titleKey: MessageKey;
  bodyKey: MessageKey;
}) {
  return (
    <View style={[styles.bullet, { borderColor: palette.border, backgroundColor: palette.surface }]}>
      <Text style={[styles.bulletTitle, { color: palette.text }]}>{t(titleKey)}</Text>
      <Text style={[styles.bulletBody, { color: palette.textMuted }]}>{t(bodyKey)}</Text>
    </View>
  );
}

function CycleSection({ palette, t }: { palette: Palette; t: T }) {
  return (
    <View>
      <Heading palette={palette}>{t('info_cycle_title')}</Heading>
      <Paragraph palette={palette}>{t('info_cycle_intro')}</Paragraph>
      <Paragraph palette={palette}>{t('info_cycle_length')}</Paragraph>
      <Subheading palette={palette}>{t('info_cycle_phases_title')}</Subheading>
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_cycle_phase_menstruation_title"
        bodyKey="info_cycle_phase_menstruation_body"
      />
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_cycle_phase_follicular_title"
        bodyKey="info_cycle_phase_follicular_body"
      />
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_cycle_phase_ovulation_title"
        bodyKey="info_cycle_phase_ovulation_body"
      />
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_cycle_phase_luteal_title"
        bodyKey="info_cycle_phase_luteal_body"
      />
      <Paragraph palette={palette}>{t('info_cycle_note')}</Paragraph>
    </View>
  );
}

function ColorsSection({ palette, t }: { palette: Palette; t: T }) {
  return (
    <View>
      <Heading palette={palette}>{t('info_colors_title')}</Heading>
      <Paragraph palette={palette}>{t('info_colors_intro')}</Paragraph>
      <View style={styles.swatchRow}>
        {PERIOD_COLORS.map((c) => (
          <View
            key={c.nameKey}
            style={[styles.swatch, { backgroundColor: c.swatch, borderColor: palette.border }]}
          />
        ))}
      </View>
      {PERIOD_COLORS.map((c) => (
        <View
          key={c.nameKey}
          style={[styles.colorRow, { borderColor: palette.border, backgroundColor: palette.surface }]}
        >
          <View style={[styles.colorDot, { backgroundColor: c.swatch, borderColor: palette.border }]} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.bulletTitle, { color: palette.text }]}>{t(c.nameKey)}</Text>
            <Text style={[styles.bulletBody, { color: palette.textMuted }]}>{t(c.descKey)}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function PreventionSection({ palette, t }: { palette: Palette; t: T }) {
  return (
    <View>
      <Heading palette={palette}>{t('info_prevention_title')}</Heading>
      <Paragraph palette={palette}>{t('info_prevention_intro')}</Paragraph>
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_prevention_iud_title"
        bodyKey="info_prevention_iud_body"
      />
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_prevention_implant_title"
        bodyKey="info_prevention_implant_body"
      />
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_prevention_pill_title"
        bodyKey="info_prevention_pill_body"
      />
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_prevention_injection_title"
        bodyKey="info_prevention_injection_body"
      />
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_prevention_condom_title"
        bodyKey="info_prevention_condom_body"
      />
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_prevention_fertility_title"
        bodyKey="info_prevention_fertility_body"
      />
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_prevention_ec_title"
        bodyKey="info_prevention_ec_body"
      />
      <Paragraph palette={palette}>{t('info_prevention_note')}</Paragraph>
    </View>
  );
}

function PregnancySection({ palette, t }: { palette: Palette; t: T }) {
  return (
    <View>
      <Heading palette={palette}>{t('info_pregnancy_title')}</Heading>
      <Paragraph palette={palette}>{t('info_pregnancy_intro')}</Paragraph>
      <Paragraph palette={palette}>{t('info_pregnancy_lmp')}</Paragraph>
      <Paragraph palette={palette}>{t('info_pregnancy_length')}</Paragraph>
      <Subheading palette={palette}>{t('info_pregnancy_trimesters_title')}</Subheading>
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_pregnancy_trimester_1_title"
        bodyKey="info_pregnancy_trimester_1_body"
      />
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_pregnancy_trimester_2_title"
        bodyKey="info_pregnancy_trimester_2_body"
      />
      <BulletItem
        palette={palette}
        t={t}
        titleKey="info_pregnancy_trimester_3_title"
        bodyKey="info_pregnancy_trimester_3_body"
      />
      <Paragraph palette={palette}>{t('info_pregnancy_signs')}</Paragraph>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 8,
  },
  closeBtnText: {
    fontSize: 24,
    fontWeight: '600',
  },
  tabsBar: {
    borderBottomWidth: 1,
  },
  tabsRow: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  tab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  content: {
    padding: 16,
    paddingTop: 12,
  },
  h1: {
    fontSize: 22,
    fontWeight: '800',
    marginTop: 8,
    marginBottom: 8,
  },
  h2: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 6,
  },
  p: {
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 10,
  },
  bullet: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
  },
  bulletTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  bulletBody: {
    fontSize: 13,
    lineHeight: 19,
  },
  swatchRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 4,
    marginBottom: 14,
  },
  swatch: {
    flex: 1,
    height: 28,
    borderRadius: 6,
    borderWidth: 1,
  },
  colorRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
  },
  colorDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
  },
  disclaimerInline: {
    fontSize: 11,
    fontStyle: 'italic',
    alignSelf: 'center',
    paddingHorizontal: 12,
    flexShrink: 1,
    maxWidth: 240,
  },
});
