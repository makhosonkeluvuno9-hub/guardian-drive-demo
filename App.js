import React, { useMemo, useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  View,
  Text,
  Pressable,
  SafeAreaView,
  ScrollView,
  TextInput,
  Switch,
  Alert,
  StyleSheet,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MapView, { Marker } from "react-native-maps";

const Stack = createNativeStackNavigator();

const COLORS = {
  navy: "#0B1F3B",
  navy2: "#102A4D",
  green: "#2EB872",
  white: "#FFFFFF",
  bg: "#F4F6F8",
  text: "#0A0F1A",
  muted: "#6B7280",
  danger: "#E11D48",
};

const mock = {
  parent: {
    name: "King (Demo)",
    child: { name: "Lerato M.", school: "Soshanguve Primary", grade: "Grade 4" },
    driver: {
      name: "Thabo N.",
      rating: 4.7,
      vehicle: "Toyota Quantum (White) - GP XX 123",
      phone: "083 000 0000",
    },
    nextPickup: "06:45",
    eta: "8 min",
  },
  route: [
    { id: "1", child: "Lerato M.", pickup: "Block H", school: "Soshanguve Primary", time: "06:45" },
    { id: "2", child: "Sipho K.", pickup: "Block J", school: "Soshanguve Primary", time: "06:55" },
    { id: "3", child: "Naledi P.", pickup: "Block F", school: "Soshanguve Secondary", time: "07:10" },
  ],
};

function Pill({ label, tone = "navy" }) {
  const bg = tone === "green" ? COLORS.green : COLORS.navy2;
  return (
    <View style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, backgroundColor: bg }}>
      <Text style={{ color: "white", fontWeight: "700", fontSize: 12 }}>{label}</Text>
    </View>
  );
}

function Card({ title, children, right }) {
  return (
    <View style={styles.card}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={styles.cardTitle}>{title}</Text>
        {right}
      </View>
      <View style={{ marginTop: 10 }}>{children}</View>
    </View>
  );
}

function PrimaryButton({ label, onPress, tone = "navy" }) {
  const bg = tone === "green" ? COLORS.green : COLORS.navy;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.btn, { backgroundColor: bg, opacity: pressed ? 0.85 : 1 }]}>
      <Text style={styles.btnText}>{label}</Text>
    </Pressable>
  );
}

function SecondaryButton({ label, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.btn2, { opacity: pressed ? 0.85 : 1 }]}>
      <Text style={styles.btn2Text}>{label}</Text>
    </Pressable>
  );
}

function RoleSelect({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={[styles.header, { paddingBottom: 18 }]}>
        <Text style={styles.brand}>GUARDIAN DRIVE</Text>
        <Text style={styles.tagline}>Safe. Tracked. Trusted.</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Card title="Choose a demo role">
          <Text style={styles.muted}>This is a pitch-ready demo with mock data (no backend).</Text>
          <View style={{ height: 12 }} />
          <PrimaryButton label="Parent Demo" onPress={() => navigation.navigate("ParentHome")} />
          <View style={{ height: 10 }} />
          <PrimaryButton label="Driver Demo" onPress={() => navigation.navigate("DriverHome")} tone="green" />
          <View style={{ height: 10 }} />
          <SecondaryButton label="Admin Demo" onPress={() => navigation.navigate("AdminHome")} />
        </Card>

        <Card title="What this demo shows" right={<Pill label="MVP" tone="green" />}>
          <Text style={styles.bullet}>• Live tracking screen (map placeholder)</Text>
          <Text style={styles.bullet}>• Booking & scheduling</Text>
          <Text style={styles.bullet}>• Subscription payments (mock)</Text>
          <Text style={styles.bullet}>• Driver route list + child info</Text>
          <Text style={styles.bullet}>• Incident reporting</Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- Parent ---------------- */

function ParentHome({ navigation }) {
  const p = mock.parent;
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Parent Dashboard</Text>
        <Text style={styles.headerSub}>Soshanguve Pilot</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Card title="Child">
          <Text style={styles.h1}>{p.child.name}</Text>
          <Text style={styles.muted}>{p.child.school} • {p.child.grade}</Text>
        </Card>

        <Card title="Today">
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <View>
              <Text style={styles.smallLabel}>Next pickup</Text>
              <Text style={styles.h1}>{p.nextPickup}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.smallLabel}>ETA</Text>
              <Text style={styles.h1}>{p.eta}</Text>
            </View>
          </View>
          <View style={{ height: 12 }} />
          <PrimaryButton label="Track ride" onPress={() => navigation.navigate("ParentTracking")} />
        </Card>

        <Card title="Driver">
          <Text style={styles.h1}>{p.driver.name}</Text>
          <Text style={styles.muted}>⭐ {p.driver.rating} • {p.driver.vehicle}</Text>
          <View style={{ height: 10 }} />
          <View style={{ flexDirection: "row", gap: 10 }}>
            <View style={{ flex: 1 }}>
              <SecondaryButton label="View profile" onPress={() => navigation.navigate("ParentDriverProfile")} />
            </View>
            <View style={{ flex: 1 }}>
              <SecondaryButton label="Chat" onPress={() => navigation.navigate("ParentChat")} />
            </View>
          </View>
        </Card>

        <Card title="Quick actions">
          <PrimaryButton label="Schedule / Booking" onPress={() => navigation.navigate("ParentBooking")} />
          <View style={{ height: 10 }} />
          <PrimaryButton label="Payments" onPress={() => navigation.navigate("ParentPayments")} tone="green" />
          <View style={{ height: 10 }} />
          <SecondaryButton label="Rate driver / Feedback" onPress={() => navigation.navigate("ParentRatings")} />
          <View style={{ height: 10 }} />
          <SecondaryButton label="Support" onPress={() => navigation.navigate("ParentSupport")} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function ParentTracking({ navigation }) {
  const region = { latitude: -25.531, longitude: 28.107, latitudeDelta: 0.08, longitudeDelta: 0.08 };
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Live Tracking</Text>
        <Text style={styles.headerSub}>Demo map (static)</Text>
      </View>

      <View style={{ padding: 16, gap: 12, flex: 1 }}>
        <View style={{ height: 320, borderRadius: 18, overflow: "hidden" }}>
          <MapView style={{ flex: 1 }} initialRegion={region}>
            <Marker coordinate={{ latitude: -25.528, longitude: 28.112 }} title="Driver" />
            <Marker coordinate={{ latitude: -25.536, longitude: 28.095 }} title="School" />
          </MapView>
        </View>

        <Card title="Trip status" right={<Pill label="On route" tone="green" />}>
          <Text style={styles.muted}>Driver: Thabo N. • ETA: 8 min</Text>
          <View style={{ height: 10 }} />
          <PrimaryButton
            label="Emergency"
            tone="navy"
            onPress={() => Alert.alert("Emergency", "Demo: This would alert Guardian Drive support + share location.")}
          />
        </Card>

        <SecondaryButton label="Back to dashboard" onPress={() => navigation.goBack()} />
      </View>
    </SafeAreaView>
  );
}

function ParentBooking() {
  const [days, setDays] = useState({ Mon: true, Tue: true, Wed: true, Thu: true, Fri: true });
  const [pickup, setPickup] = useState("06:45");
  const [drop, setDrop] = useState("14:30");
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Schedule / Booking</Text>
        <Text style={styles.headerSub}>Set repeating trips</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Card title="Days">
          {Object.keys(days).map((d) => (
            <View key={d} style={styles.row}>
              <Text style={styles.rowText}>{d}</Text>
              <Switch value={days[d]} onValueChange={(v) => setDays((s) => ({ ...s, [d]: v }))} />
            </View>
          ))}
        </Card>

        <Card title="Times">
          <Text style={styles.smallLabel}>Pickup time</Text>
          <TextInput value={pickup} onChangeText={setPickup} placeholder="06:45" style={styles.input} />
          <Text style={[styles.smallLabel, { marginTop: 10 }]}>Drop-off time</Text>
          <TextInput value={drop} onChangeText={setDrop} placeholder="14:30" style={styles.input} />
        </Card>

        <PrimaryButton label="Save schedule (demo)" tone="green" onPress={() => Alert.alert("Saved", "Demo: Schedule saved successfully.")} />
      </ScrollView>
    </SafeAreaView>
  );
}

function ParentPayments() {
  const [paid, setPaid] = useState(false);
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Payments</Text>
        <Text style={styles.headerSub}>Monthly subscription</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Card title="Current month" right={<Pill label={paid ? "Paid" : "Unpaid"} tone={paid ? "green" : "navy"} />}>
          <Text style={styles.h1}>R450</Text>
          <Text style={styles.muted}>Subscription • 1 child</Text>
          <View style={{ height: 12 }} />
          <PrimaryButton
            label={paid ? "Paid (demo)" : "Pay now (demo)"}
            tone={paid ? "navy" : "green"}
            onPress={() => setPaid(true)}
          />
        </Card>

        <Card title="History">
          <Text style={styles.bullet}>• Jan: R450 (Paid)</Text>
          <Text style={styles.bullet}>• Feb: R450 ({paid ? "Paid" : "Unpaid"})</Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function ParentDriverProfile() {
  const d = mock.parent.driver;
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Driver Profile</Text>
        <Text style={styles.headerSub}>Verified (demo)</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Card title={d.name} right={<Pill label={`⭐ ${d.rating}`} tone="green" />}>
          <Text style={styles.muted}>{d.vehicle}</Text>
          <View style={{ height: 10 }} />
          <Text style={styles.bullet}>• Documents: ID, License, Vehicle reg</Text>
          <Text style={styles.bullet}>• Safety: GPS tracking enabled</Text>
                  </Card>
        <SecondaryButton label="Call (demo)" onPress={() => Alert.alert("Call", `Demo: calling ${d.phone}`)} />
      </ScrollView>
    </SafeAreaView>
  );
}

function ParentChat() {
  const [msg, setMsg] = useState("");
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chat</Text>
        <Text style={styles.headerSub}>Parent ↔ Driver</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Card title="Messages">
          <Text style={styles.bullet}>Driver: Morning! I’m on my way.</Text>
          <Text style={styles.bullet}>Parent: Thanks, please pick up at the gate.</Text>
        </Card>

        <Card title="Send message">
          <TextInput value={msg} onChangeText={setMsg} placeholder="Type a message..." style={styles.input} />
          <View style={{ height: 10 }} />
          <PrimaryButton label="Send (demo)" onPress={() => { setMsg(""); Alert.alert("Sent", "Demo: message sent."); }} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function ParentRatings() {
  const [stars, setStars] = useState("5");
  const [comment, setComment] = useState("");
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Rate & Feedback</Text>
        <Text style={styles.headerSub}>Build trust</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Card title="Rating">
          <Text style={styles.smallLabel}>Stars (1–5)</Text>
          <TextInput value={stars} onChangeText={setStars} keyboardType="number-pad" style={styles.input} />
          <Text style={[styles.smallLabel, { marginTop: 10 }]}>Comment</Text>
          <TextInput value={comment} onChangeText={setComment} placeholder="Optional comment..." style={[styles.input, { height: 90 }]} multiline />
          <View style={{ height: 10 }} />
          <PrimaryButton label="Submit (demo)" tone="green" onPress={() => Alert.alert("Submitted", "Demo: feedback received. Thank you!")} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function ParentSupport() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Support</Text>
        <Text style={styles.headerSub}>Guardian Drive Helpdesk</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Card title="Contact">
          <Text style={styles.bullet}>• WhatsApp/Call: 083 887 5292</Text>
          <Text style={styles.bullet}>• Hours: 06:00 – 18:00</Text>
          <Text style={styles.bullet}>• Emergency: Use the in-app Emergency button</Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- Driver ---------------- */

function DriverHome({ navigation }) {
  const [online, setOnline] = useState(true);
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Driver Dashboard</Text>
        <Text style={styles.headerSub}>Route • Soshanguve</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Card title="Status" right={<Pill label={online ? "Online" : "Offline"} tone={online ? "green" : "navy"} />}>
          <View style={styles.row}>
            <Text style={styles.rowText}>Go online</Text>
            <Switch value={online} onValueChange={setOnline} />
          </View>
        </Card>

        <Card title="Today’s route" right={<Pill label={`${mock.route.length} stops`} tone="green" />}>
          <Text style={styles.muted}>Tap to view pickups and child info.</Text>
          <View style={{ height: 10 }} />
          <PrimaryButton label="Open route list" onPress={() => navigation.navigate("DriverRoute")} tone="green" />
        </Card>

        <Card title="Quick actions">
          <PrimaryButton label="Incident report" onPress={() => navigation.navigate("DriverIncident")} />
          <View style={{ height: 10 }} />
          <SecondaryButton label="Earnings" onPress={() => navigation.navigate("DriverEarnings")} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function DriverRoute({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Route List</Text>
        <Text style={styles.headerSub}>Pickups for today</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        {mock.route.map((r) => (
          <Pressable key={r.id} onPress={() => navigation.navigate("DriverChild", { stop: r })} style={styles.stop}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "800", color: COLORS.text }}>{r.child}</Text>
              <Text style={styles.muted}>{r.pickup} → {r.school}</Text>
            </View>
            <Pill label={r.time} />
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function DriverChild({ route, navigation }) {
  const stop = route.params.stop;
  const [status, setStatus] = useState("Pending");
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Child Detail</Text>
        <Text style={styles.headerSub}>{stop.child}</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Card title="Info" right={<Pill label={status} tone={status === "Dropped" ? "green" : "navy"} />}>
          <Text style={styles.bullet}>• Pickup: {stop.pickup}</Text>
          <Text style={styles.bullet}>• School: {stop.school}</Text>
          <Text style={styles.bullet}>• Time: {stop.time}</Text>
          <Text style={styles.bullet}>• Guardian: (demo) 083 000 0000</Text>
        </Card>

        <Card title="Update trip status">
          <PrimaryButton label="Mark picked up" tone="green" onPress={() => setStatus("Picked")} />
          <View style={{ height: 10 }} />
          <PrimaryButton label="Mark dropped off" onPress={() => setStatus("Dropped")} />
          <View style={{ height: 10 }} />
          <SecondaryButton label="Navigate (demo)" onPress={() => Alert.alert("Navigation", "Demo: would open Google Maps navigation.")} />
        </Card>

        <SecondaryButton label="Back to route" onPress={() => navigation.goBack()} />
      </ScrollView>
    </SafeAreaView>
  );
}

function DriverEarnings() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Earnings</Text>
        <Text style={styles.headerSub}>Monthly (demo)</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Card title="This month" right={<Pill label="Estimated" tone="green" />}>
          <Text style={styles.h1}>R 6,800</Text>
          <Text style={styles.muted}>Based on assigned learners (demo)</Text>
        </Card>
        <Card title="Payout">
          <Text style={styles.bullet}>• Next payout: 28 Feb</Text>
          <Text style={styles.bullet}>• Deductions: platform fee included</Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function DriverIncident() {
  const [type, setType] = useState("Parent absent");
  const [note, setNote] = useState("");
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Incident Report</Text>
        <Text style={styles.headerSub}>Safety first</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Card title="Type">
          <Text style={styles.smallLabel}>Incident type</Text>
          <TextInput value={type} onChangeText={setType} style={styles.input} />
          <Text style={[styles.smallLabel, { marginTop: 10 }]}>Notes</Text>
          <TextInput value={note} onChangeText={setNote} placeholder="Describe what happened..." style={[styles.input, { height: 110 }]} multiline />
          <View style={{ height: 10 }} />
          <PrimaryButton label="Submit (demo)" tone="green" onPress={() => Alert.alert("Submitted", "Demo: incident sent to admin.")} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- Admin (Demo) ---------------- */

function AdminHome() {
  const tiles = useMemo(() => ([
    { k: "Online drivers", v: "8" },
    { k: "Active trips", v: "5" },
    { k: "Parents", v: "62" },
    { k: "Revenue (month)", v: "R 24,800" },
  ]), []);
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Admin Dashboard</Text>
        <Text style={styles.headerSub}>Overview (demo)</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
          {tiles.map(t => (
            <View key={t.k} style={styles.tile}>
              <Text style={styles.smallLabel}>{t.k}</Text>
              <Text style={styles.h1}>{t.v}</Text>
            </View>
          ))}
        </View>

        <Card title="Approvals (demo)">
          <Text style={styles.bullet}>• Driver: “Mpho S.” — Pending documents</Text>
          <Text style={styles.bullet}>• Parent: “Nomsa D.” — Waiting verification</Text>
        </Card>

        <Card title="Support (demo)">
          <Text style={styles.bullet}>• Ticket: Late pickup (Block J)</Text>
          <Text style={styles.bullet}>• Ticket: Payment confirmation</Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- App ---------------- */

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="RoleSelect"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: COLORS.bg },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="RoleSelect" component={RoleSelect} />

        {/* Parent */}
        <Stack.Screen name="ParentHome" component={ParentHome} />
        <Stack.Screen name="ParentTracking" component={ParentTracking} />
        <Stack.Screen name="ParentBooking" component={ParentBooking} />
        <Stack.Screen name="ParentPayments" component={ParentPayments} />
        <Stack.Screen name="ParentDriverProfile" component={ParentDriverProfile} />
        <Stack.Screen name="ParentChat" component={ParentChat} />
        <Stack.Screen name="ParentRatings" component={ParentRatings} />
        <Stack.Screen name="ParentSupport" component={ParentSupport} />

        {/* Driver */}
        <Stack.Screen name="DriverHome" component={DriverHome} />
        <Stack.Screen name="DriverRoute" component={DriverRoute} />
        <Stack.Screen name="DriverChild" component={DriverChild} />
        <Stack.Screen name="DriverEarnings" component={DriverEarnings} />
        <Stack.Screen name="DriverIncident" component={DriverIncident} />

        {/* Admin */}
        <Stack.Screen name="AdminHome" component={AdminHome} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  header: { padding: 18, backgroundColor: COLORS.navy, borderBottomLeftRadius: 18, borderBottomRightRadius: 18 },
  brand: { color: "white", fontWeight: "900", fontSize: 24, letterSpacing: 1 },
  tagline: { color: "white", opacity: 0.9, marginTop: 6, fontStyle: "italic", fontWeight: "600" },
  headerTitle: { color: "white", fontWeight: "900", fontSize: 20 },
  headerSub: { color: "white", opacity: 0.85, marginTop: 4, fontWeight: "600" },

  card: { backgroundColor: "white", borderRadius: 18, padding: 14, shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 10, elevation: 2 },
  cardTitle: { fontWeight: "900", fontSize: 14, color: COLORS.text, letterSpacing: 0.2 },
  muted: { color: COLORS.muted, fontWeight: "600" },
  bullet: { color: COLORS.text, marginTop: 6, fontWeight: "600" },
  h1: { fontSize: 22, fontWeight: "900", color: COLORS.text, marginTop: 2 },

  btn: { borderRadius: 14, paddingVertical: 12, alignItems: "center" },
  btnText: { color: "white", fontWeight: "900", fontSize: 14 },
  btn2: { borderRadius: 14, paddingVertical: 12, alignItems: "center", borderWidth: 1.2, borderColor: "#D1D5DB", backgroundColor: "white" },
  btn2Text: { color: COLORS.text, fontWeight: "900", fontSize: 14 },

  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8 },
  rowText: { fontWeight: "800", color: COLORS.text },

  input: { borderWidth: 1.2, borderColor: "#D1D5DB", borderRadius: 12, padding: 10, backgroundColor: "white", fontWeight: "700" },

  stop: { backgroundColor: "white", borderRadius: 18, padding: 14, flexDirection: "row", alignItems: "center", gap: 10, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },

  tile: { width: "48%", backgroundColor: "white", borderRadius: 18, padding: 14, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
});
