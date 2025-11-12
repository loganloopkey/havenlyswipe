import React, { useState, useContext, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { setDoc, doc, getDocs, collection } from "firebase/firestore";
import { db } from "../firebase";
import { AuthContext } from "../auth/AuthProvider";
import sampleListings from "../seed/sample_listings.json";

function Card({ listing }) {
  return (
    <div
      style={{
        width: 340,
        height: 520,
        borderRadius: 16,
        overflow: "hidden",
        background: "#fff",
        boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
      }}
    >
      <div
        style={{
          height: 300,
          backgroundImage: `url(${listing.images?.[0]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div style={{ padding: 12 }}>
        <div style={{ fontWeight: 800 }}>{listing.price}</div>
        <div style={{ color: "#666" }}>{listing.address}</div>
        <div style={{ marginTop: 8, color: "#777" }}>
          {listing.beds} bd • {listing.baths} ba • {listing.sqft} sqft
        </div>
      </div>
    </div>
  );
}

export default function SwipePage() {
  const { user } = useContext(AuthContext);
  const [listings, setListings] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipeDir, setSwipeDir] = useState(null);

  // 🧠 Load listings and filter out favorites
  useEffect(() => {
    async function loadListings() {
      let data = sampleListings;

      if (user) {
        const favRef = collection(db, `users/${user.uid}/favorites`);
        const favSnap = await getDocs(favRef);
        const favIds = favSnap.docs.map((doc) => doc.id);
        // Remove any listings already in favorites
        data = data.filter((listing) => !favIds.includes(listing.id));
      }

      setListings(data);
    }

    loadListings();
  }, [user]);

  async function handleSwipe(dir, listing) {
    setSwipeDir(dir);

    if (dir === "right" && user) {
      await setDoc(doc(db, `users/${user.uid}/favorites/${listing.id}`), listing);
      console.log("✅ Added to favorites:", listing.address);
    }

    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
      setSwipeDir(null);
    }, 400);
  }

  const current = listings[currentIndex];

  if (!current)
    return (
      <div style={{ textAlign: "center", marginTop: 100 }}>
        No more listings!
      </div>
    );

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f7f7f7",
      }}
    >
      <div style={{ position: "relative", width: 340, height: 520 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{
              x: swipeDir === "right" ? 500 : swipeDir === "left" ? -500 : 0,
              opacity: 0,
              rotate: swipeDir === "right" ? 25 : swipeDir === "left" ? -25 : 0,
            }}
            transition={{ duration: 0.35 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(e, info) => {
              if (info.offset.x > 100) handleSwipe("right", current);
              else if (info.offset.x < -100) handleSwipe("left", current);
            }}
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              cursor: "grab",
            }}
          >
            <Card listing={current} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
