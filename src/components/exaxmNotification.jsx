import React, { useState, useEffect, useCallback } from "react";

const ExamNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("all");
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isAutoFetching, setIsAutoFetching] = useState(true);
  const [newUpdates, setNewUpdates] = useState([]);
  const [showSettings, setShowSettings] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [userPreferences, setUserPreferences] = useState({
    enableNotifications: true,
    autoRefresh: true,
    refreshInterval: 300000,
    preferredExams: ["jee", "neet", "cuet", "nda"],
  });

  // Official website endpoints (mocked for this demo)
  const examSources = {
    jee: {
      name: "JEE Main",
      url: "https://jeemain.nta.nic.in/api/notifications",
      selector: ".notification-item",
      lastCheck: null,
    },
    neet: {
      name: "NEET",
      url: "https://neet.nta.nic.in/api/updates",
      selector: ".update-item",
      lastCheck: null,
    },
    cuet: {
      name: "CUET",
      url: "https://cuet.samarth.ac.in/api/announcements",
      selector: ".announcement",
      lastCheck: null,
    },
    nda: {
      name: "NDA",
      url: "https://www.upsc.gov.in/api/nda-notifications",
      selector: ".nda-update",
      lastCheck: null,
    },
    gate: {
      name: "GATE",
      url: "https://gate.iisc.ac.in/api/notifications",
      selector: ".gate-notice",
      lastCheck: null,
    },
  };

  const fetchExamUpdates = useCallback(async (examType) => {
    try {
      await new Promise((resolve) =>
        setTimeout(resolve, Math.random() * 2000 + 1000)
      );

      const mockUpdates = {
        jee: {
          id: `jee-${Date.now()}`,
          name: "JEE Main 2025",
          type: "engineering",
          startDate: "2025-12-01",
          endDate: "2025-12-31",
          examDate: "2026-01-24",
          price: "₹1000 (General), ₹500 (SC/ST/PwD)",
          documents: [
            "Class 10th Certificate",
            "Class 12th Certificate",
            "Category Certificate (if applicable)",
            "PwD Certificate (if applicable)",
            "Passport Size Photo",
          ],
          description:
            "Joint Entrance Examination for admission to NITs, IIITs, and other engineering colleges",
          status: "upcoming",
          priority: "high",
          isNew: Math.random() > 0.7,
          lastUpdated: new Date().toISOString(),
          trending: Math.random() > 0.8,
        },
        neet: {
          id: `neet-${Date.now()}`,
          name: "NEET UG 2025",
          type: "medical",
          startDate: "2025-12-15",
          endDate: "2026-01-15",
          examDate: "2026-05-05",
          price: "₹1700 (General), ₹1500 (SC/ST/OBC), ₹900 (PwD)",
          documents: [
            "Class 10th Certificate",
            "Class 12th Certificate",
            "Category Certificate",
            "Passport Size Photo",
            "Signature",
          ],
          description:
            "National Eligibility cum Entrance Test for medical courses",
          status: "upcoming",
          priority: "high",
          isNew: Math.random() > 0.7,
          lastUpdated: new Date().toISOString(),
          trending: Math.random() > 0.8,
        },
        cuet: {
          id: `cuet-${Date.now()}`,
          name: "CUET UG 2025",
          type: "university",
          startDate: "2025-11-20",
          endDate: "2025-12-20",
          examDate: "2026-05-15",
          price: "₹650 for 1-3 subjects, ₹1300 for 4-9 subjects",
          documents: [
            "Class 12th Certificate",
            "Category Certificate",
            "Passport Size Photo",
            "Signature",
          ],
          description:
            "Common University Entrance Test for central universities",
          status: "active",
          priority: "medium",
          isNew: Math.random() > 0.8,
          lastUpdated: new Date().toISOString(),
          trending: Math.random() > 0.8,
        },
      };

      return mockUpdates[examType] || null;
    } catch (error) {
      console.error(`Error fetching ${examType} updates:`, error);
      return null;
    }
  }, []);

  const checkForUpdates = useCallback(async () => {
    if (!isOnline || !userPreferences.autoRefresh) return;

    const updates = [];
    for (const examType of userPreferences.preferredExams) {
      const update = await fetchExamUpdates(examType);
      if (update && update.isNew) {
        updates.push(update);
      }
    }

    if (updates.length > 0) {
      setNewUpdates((prev) => [...prev, ...updates]);
      setNotifications((prev) => {
        const updatedNotifications = [...prev];
        updates.forEach((update) => {
          const existingIndex = updatedNotifications.findIndex(
            (n) => n.name === update.name
          );
          if (existingIndex >= 0) {
            updatedNotifications[existingIndex] = update;
          } else {
            updatedNotifications.unshift(update);
          }
        });
        return updatedNotifications;
      });

      if (userPreferences.enableNotifications && "Notification" in window) {
        updates.forEach((update) => {
          new Notification(`New Update: ${update.name}`, {
            body: `Application dates have been updated. Check now!`,
            icon: "/exam-icon.png",
            badge: "/exam-badge.png",
            tag: update.id,
          });
        });
      }
    }

    setLastUpdated(new Date());
  }, [isOnline, userPreferences, fetchExamUpdates]);

  useEffect(() => {
    if (
      userPreferences.enableNotifications &&
      "Notification" in window &&
      Notification.permission === "default"
    ) {
      Notification.requestPermission();
    }
  }, [userPreferences.enableNotifications]);

  useEffect(() => {
    if (!isAutoFetching || !userPreferences.autoRefresh) return;

    const interval = setInterval(
      checkForUpdates,
      userPreferences.refreshInterval
    );
    return () => clearInterval(interval);
  }, [
    checkForUpdates,
    isAutoFetching,
    userPreferences.autoRefresh,
    userPreferences.refreshInterval,
  ]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    const loadInitialData = async () => {
      const initialData = [];
      for (const examType of userPreferences.preferredExams) {
        const data = await fetchExamUpdates(examType);
        if (data) {
          data.isNew = false;
          initialData.push(data);
        }
      }
      setNotifications(initialData);
      setLastUpdated(new Date());
    };

    loadInitialData();
  }, [fetchExamUpdates, userPreferences.preferredExams]);

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "upcoming":
        return "text-amber-400 bg-amber-500/10 border-amber-500/20";
      case "closed":
        return "text-rose-400 bg-rose-500/10 border-rose-500/20";
      default:
        return "text-slate-400 bg-slate-500/10 border-slate-500/20";
    }
  };

  const getPriorityIcon = (priority) => {
    const iconProps = { className: "w-4 h-4" };
    switch (priority) {
      case "high":
        return (
          <svg
            {...iconProps}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        );
      case "medium":
        return (
          <svg
            {...iconProps}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 8a6 6 0 0 1 12 0c0 7-3 9-3 9H9s-3-2-3-9Z" />
            <path d="M10.375 22h3.25" />
            <path d="M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Z" />
          </svg>
        );
      case "low":
        return (
          <svg
            {...iconProps}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 8a6 6 0 0 1 12 0c0 7-3 9-3 9H9s-3-2-3-9Z" />
            <path d="M10.375 22h3.25" />
            <path d="M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Z" />
          </svg>
        );
      default:
        return (
          <svg
            {...iconProps}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 8a6 6 0 0 1 12 0c0 7-3 9-3 9H9s-3-2-3-9Z" />
            <path d="M10.375 22h3.25" />
            <path d="M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Z" />
          </svg>
        );
    }
  };

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "all") return true;
    return notification.type === filter;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getDaysRemaining = (endDate) => {
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    await checkForUpdates();
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const dismissNewUpdate = (updateId) => {
    setNewUpdates((prev) => prev.filter((update) => update.id !== updateId));
  };

  const toggleExamPreference = (exam) => {
    setUserPreferences((prev) => ({
      ...prev,
      preferredExams: prev.preferredExams.includes(exam)
        ? prev.preferredExams.filter((e) => e !== exam)
        : [...prev.preferredExams, exam],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/3 to-purple-500/3 rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-6">
        {/* Enhanced Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="relative">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent flex items-center gap-4">
                <div className="relative">
                  {/* Bell Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-12 h-12 text-blue-400 drop-shadow-2xl"
                  >
                    <path d="M6 8a6 6 0 0 1 12 0c0 7-3 9-3 9H9s-3-2-3-9Z" />
                    <path d="M10.375 22h3.25" />
                    <path d="M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Z" />
                  </svg>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full animate-ping"></div>
                </div>
                Exam Notifications
                {newUpdates.length > 0 && (
                  <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm px-3 py-1 rounded-full shadow-lg animate-bounce">
                    {newUpdates.length} new
                  </span>
                )}
              </h1>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-full opacity-50"></div>
            </div>

            <div className="flex items-center gap-4">
              {/* Enhanced Online Status */}
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl border shadow-lg transition-all duration-300 ${
                  isOnline
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-emerald-500/20"
                    : "bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-rose-500/20"
                }`}
              >
                {isOnline ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <path d="M12 20h.01" />
                    <path d="M2 8.82a15 15 0 0 1 20 0" />
                    <path d="M5 12.859a10 10 0 0 1 14 0" />
                    <path d="M8.5 16.516a5 5 0 0 1 7 0" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <line x1="2" x2="22" y1="2" y2="22" />
                    <path d="M8.5 16.516a5 5 0 0 1 7 0" />
                    <path d="M5 12.859a10 10 0 0 1 8.5-4.471" />
                    <path d="M2 8.82a15 15 0 0 1 8.169-3.411" />
                    <line x1="12" x2="12" y1="20" y2="20" />
                  </svg>
                )}
                {isOnline ? "Online" : "Offline"}
                {isOnline && (
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                )}
              </div>

              {/* Enhanced Manual Refresh */}
              <button
                onClick={handleManualRefresh}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 px-6 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-blue-500/25 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed backdrop-blur-xl border border-blue-500/20"
                disabled={!isOnline}
              >
                {/* RefreshCw Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
                >
                  <path d="M21 12A9 9 0 0 0 6 5.38a9.49 9.49 0 0 1-1 7.9" />
                  <path d="M3 12A9 9 0 0 0 18 18.62a9.49 9.49 0 0 1 1-7.9" />
                  <path d="M17 19h4v-4" />
                  <path d="M3 5h4V1" />
                </svg>
                {isRefreshing ? "Refreshing..." : "Refresh"}
              </button>

              {/* Enhanced Settings */}
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="flex items-center gap-2 bg-slate-800/50 hover:bg-slate-700/50 px-6 py-3 rounded-full transition-all duration-300 shadow-lg backdrop-blur-xl border border-slate-600/20 hover:border-slate-500/30 transform hover:scale-105"
              >
                {/* Settings Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 0-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.25.43a2 2 0 0 0 0 2l.08.15a2 2 0 0 1-.73 2.73l-.43.25a2 2 0 0 0 0 2l.43.25a2 2 0 0 1 1 1.73v.18a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 0 2 0l.15.08a2 2 0 0 0 2.73-.73l.25-.43a2 2 0 0 0 0-2l-.08-.15a2 2 0 0 1 .73-2.73l.43-.25a2 2 0 0 0 0-2l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                Settings
              </button>
            </div>
          </div>

          <p className="text-slate-400 text-lg">
            🚀 Automatically fetched from official websites • Last updated:{" "}
            <span className="text-cyan-400">
              {lastUpdated ? lastUpdated.toLocaleTimeString() : "Never"}
            </span>
          </p>
        </div>

        {/* Enhanced New Updates Alert */}
        {newUpdates.length > 0 && (
          <div className="mb-8 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 border border-blue-500/20 rounded-2xl p-6 shadow-2xl backdrop-blur-xl animate-pulse">
            <h3 className="text-blue-400 font-bold text-xl mb-4 flex items-center gap-3">
              <div className="relative">
                {/* AlertCircle Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" x2="12" y1="8" y2="12" />
                  <line x1="12" x2="12.01" y1="16" y2="16" />
                </svg>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full animate-ping"></div>
              </div>
              🎉 New Updates Available!
            </h3>
            <div className="space-y-3">
              {newUpdates.map((update) => (
                <div
                  key={update.id}
                  className="flex items-center justify-between bg-slate-800/50 p-4 rounded-xl border border-slate-600/20 backdrop-blur-xl"
                >
                  <span className="text-white font-medium">
                    {update.name} - Dates Updated ✨
                  </span>
                  <button
                    onClick={() => dismissNewUpdate(update.id)}
                    className="text-emerald-400 hover:text-emerald-300 transform hover:scale-110 transition-all duration-200"
                  >
                    {/* Check Icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-5 h-5"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Settings Panel */}
        {showSettings && (
          <div className="mb-8 bg-slate-800/30 backdrop-blur-xl border border-slate-600/20 rounded-2xl p-8 shadow-2xl animate-fade-in">
            <h3 className="text-white font-bold text-2xl mb-6 flex items-center gap-3">
              {/* Settings Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6 text-purple-400"
              >
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 0-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.25.43a2 2 0 0 0 0 2l.08.15a2 2 0 0 1-.73 2.73l-.43.25a2 2 0 0 0 0 2l.43.25a2 2 0 0 1 1 1.73v.18a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 0 2 0l.15.08a2 2 0 0 0 2.73-.73l.25-.43a2 2 0 0 0 0-2l-.08-.15a2 2 0 0 1 .73-2.73l.43-.25a2 2 0 0 0 0-2l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Notification Settings
            </h3>

            <div className="space-y-6">
              {/* Enhanced Toggle Switches */}
              <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl">
                <div className="flex items-center gap-3">
                  {/* Bell Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 text-blue-400"
                  >
                    <path d="M6 8a6 6 0 0 1 12 0c0 7-3 9-3 9H9s-3-2-3-9Z" />
                    <path d="M10.375 22h3.25" />
                    <path d="M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Z" />
                  </svg>
                  <span className="text-slate-200 font-medium">
                    Browser Notifications
                  </span>
                </div>
                <button
                  onClick={() =>
                    setUserPreferences((prev) => ({
                      ...prev,
                      enableNotifications: !prev.enableNotifications,
                    }))
                  }
                  className={`relative w-14 h-7 rounded-full transition-all duration-300 ${
                    userPreferences.enableNotifications
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg shadow-blue-500/30"
                      : "bg-slate-600"
                  }`}
                >
                  <div
                    className={`absolute w-5 h-5 bg-white rounded-full top-1 transition-all duration-300 transform ${
                      userPreferences.enableNotifications
                        ? "translate-x-7"
                        : "translate-x-1"
                    } shadow-lg`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl">
                <div className="flex items-center gap-3">
                  {/* RefreshCw Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 text-emerald-400"
                  >
                    <path d="M21 12A9 9 0 0 0 6 5.38a9.49 9.49 0 0 1-1 7.9" />
                    <path d="M3 12A9 9 0 0 0 18 18.62a9.49 9.49 0 0 1 1-7.9" />
                    <path d="M17 19h4v-4" />
                    <path d="M3 5h4V1" />
                  </svg>
                  <span className="text-slate-200 font-medium">
                    Auto Refresh
                  </span>
                </div>
                <button
                  onClick={() =>
                    setUserPreferences((prev) => ({
                      ...prev,
                      autoRefresh: !prev.autoRefresh,
                    }))
                  }
                  className={`relative w-14 h-7 rounded-full transition-all duration-300 ${
                    userPreferences.autoRefresh
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/30"
                      : "bg-slate-600"
                  }`}
                >
                  <div
                    className={`absolute w-5 h-5 bg-white rounded-full top-1 transition-all duration-300 transform ${
                      userPreferences.autoRefresh
                        ? "translate-x-7"
                        : "translate-x-1"
                    } shadow-lg`}
                  />
                </button>
              </div>

              {/* Enhanced Dropdown */}
              <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl">
                <div className="flex items-center gap-3">
                  {/* Clock Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 text-amber-400"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span className="text-slate-200 font-medium">
                    Refresh Interval
                  </span>
                </div>
                <select
                  value={userPreferences.refreshInterval}
                  onChange={(e) =>
                    setUserPreferences((prev) => ({
                      ...prev,
                      refreshInterval: parseInt(e.target.value),
                    }))
                  }
                  className="bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:border-blue-500 transition-colors backdrop-blur-xl"
                >
                  <option value={60000}>1 minute</option>
                  <option value={300000}>5 minutes</option>
                  <option value={600000}>10 minutes</option>
                  <option value={1800000}>30 minutes</option>
                </select>
              </div>

              {/* Enhanced Exam Preferences */}
              <div className="p-4 bg-slate-700/30 rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  {/* Star Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 text-yellow-400"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <span className="text-slate-200 font-medium">
                    Monitor These Exams
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {Object.keys(examSources).map((exam) => (
                    <button
                      key={exam}
                      onClick={() => toggleExamPreference(exam)}
                      className={`px-4 py-2 rounded-lg uppercase text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                        userPreferences.preferredExams.includes(exam)
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25"
                          : "bg-slate-700 text-slate-300 hover:bg-slate-600 border border-slate-600"
                      }`}
                    >
                      {exam}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Filter Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {["all", "engineering", "medical", "university", "defence"].map(
              (category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-6 py-3 rounded-full capitalize transition-all duration-300 font-medium transform hover:scale-105 ${
                    filter === category
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25 border border-blue-500/20"
                      : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 backdrop-blur-xl border border-slate-600/20"
                  }`}
                >
                  {category}
                  {filter === category && (
                    <div className="w-1 h-1 bg-white rounded-full inline-block ml-2 animate-pulse"></div>
                  )}
                </button>
              )
            )}
          </div>
        </div>

        {/* Enhanced Notifications Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredNotifications.map((notification, index) => {
            const daysRemaining = getDaysRemaining(notification.endDate);

            return (
              <div
                key={notification.id}
                className={`group relative bg-slate-800/30 backdrop-blur-xl rounded-2xl p-6 border transition-all duration-500 hover:scale-105 hover:rotate-1 transform-gpu ${
                  notification.isNew
                    ? "border-blue-500 shadow-2xl shadow-blue-500/20 animate-pulse-slow"
                    : "border-slate-600/20 hover:border-slate-500/30 hover:shadow-2xl hover:shadow-slate-500/10"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Trending Badge */}
                {notification.trending && (
                  <div className="absolute -top-2 -right-2 bg-gradient-to-r from-rose-500 to-pink-500 p-2 rounded-full shadow-lg animate-bounce">
                    {/* TrendingUp Icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4 text-white"
                    >
                      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                      <polyline points="16 7 22 7 22 13" />
                    </svg>
                  </div>
                )}

                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      {getPriorityIcon(notification.priority)}
                      {notification.priority === "high" && (
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full animate-ping"></div>
                      )}
                    </div>
                    <h3 className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors">
                      {notification.name}
                    </h3>
                    {notification.isNew && (
                      <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs px-3 py-1 rounded-full shadow-lg animate-pulse font-medium">
                        ✨ NEW
                      </span>
                    )}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-xl ${getStatusColor(
                      notification.status
                    )}`}
                  >
                    {notification.status.toUpperCase()}
                  </span>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  {notification.description}
                </p>

                {/* Important Dates */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 text-sm bg-slate-700/20 p-3 rounded-lg">
                    {/* Calendar Icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4 text-blue-400"
                    >
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                    <span className="text-slate-300 font-medium">Start:</span>
                    <span className="text-white font-bold">
                      {formatDate(notification.startDate)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm bg-slate-700/20 p-3 rounded-lg">
                    {/* Clock Icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4 text-orange-400"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span className="text-slate-300 font-medium">End:</span>
                    <span className="text-white font-bold">
                      {formatDate(notification.endDate)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm bg-slate-700/20 p-3 rounded-lg">
                    {/* Calendar Icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4 text-emerald-400"
                    >
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                    <span className="text-slate-300 font-medium">Exam:</span>
                    <span className="text-white font-bold">
                      {formatDate(notification.examDate)}
                    </span>
                  </div>

                  {/* Enhanced Days remaining alert */}
                  {daysRemaining > 0 && daysRemaining <= 30 && (
                    <div className="bg-gradient-to-r from-amber-500/10 to-rose-500/10 border border-amber-500/30 rounded-lg p-3 animate-pulse">
                      <p className="text-amber-400 text-sm font-bold flex items-center gap-2">
                        {/* AlertCircle Icon */}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-4 h-4"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <line x1="12" x2="12" y1="8" y2="12" />
                          <line x1="12" x2="12.01" y1="16" y2="16" />
                        </svg>
                        ⚠️ Only {daysRemaining} days left to apply!
                      </p>
                    </div>
                  )}
                </div>

                {/* Price */}
                <div className="mb-6 bg-slate-700/20 p-4 rounded-lg">
                  <div className="flex items-start gap-3 text-sm">
                    {/* DollarSign Icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4 text-emerald-400 mt-1"
                    >
                      <line x1="12" x2="12" y1="2" y2="22" />
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                    <div>
                      <span className="text-slate-300 font-medium block mb-1">
                        Application Fee:
                      </span>
                      <p className="text-white font-bold">
                        {notification.price}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Documents Required */}
                <div className="mb-6 bg-slate-700/20 p-4 rounded-lg">
                  <div className="flex items-start gap-3 text-sm">
                    {/* FileText Icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4 text-purple-400 mt-1"
                    >
                      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" x2="8" y1="13" y2="13" />
                      <line x1="16" x2="8" y1="17" y2="17" />
                      <line x1="10" x2="8" y1="9" y2="9" />
                    </svg>
                    <div className="flex-1">
                      <span className="text-slate-300 font-medium block mb-2">
                        Documents Required:
                      </span>
                      <ul className="text-white text-xs space-y-2">
                        {notification.documents
                          .slice(0, 3)
                          .map((doc, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
                              <span className="font-medium">{doc}</span>
                            </li>
                          ))}
                        {notification.documents.length > 3 && (
                          <li className="text-slate-400 font-medium">
                            +{notification.documents.length - 3} more documents
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Enhanced Action Button */}
                <button
                  className={`w-full py-3 rounded-xl text-sm font-bold transition-all duration-300 transform hover:scale-105 shadow-lg ${
                    notification.status === "active"
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-blue-500/25"
                      : notification.status === "upcoming"
                      ? "bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white shadow-amber-500/25"
                      : "bg-slate-700 text-slate-400 cursor-not-allowed"
                  }`}
                  disabled={notification.status === "closed"}
                >
                  {notification.status === "active"
                    ? "🚀 Apply Now"
                    : notification.status === "upcoming"
                    ? "⏰ Set Reminder"
                    : "❌ Application Closed"}
                </button>
              </div>
            );
          })}
        </div>

        {/* Enhanced Empty State */}
        {filteredNotifications.length === 0 && (
          <div className="text-center py-20">
            <div className="relative mb-8">
              {/* Bell Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="96"
                height="96"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-24 h-24 text-slate-600 mx-auto"
              >
                <path d="M6 8a6 6 0 0 1 12 0c0 7-3 9-3 9H9s-3-2-3-9Z" />
                <path d="M10.375 22h3.25" />
                <path d="M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Z" />
              </svg>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-bounce"></div>
            </div>
            <h3 className="text-2xl font-bold text-slate-400 mb-4">
              No notifications found
            </h3>
            <p className="text-slate-500 text-lg">
              Try selecting a different category or check your settings
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 text-center border-t border-slate-700/50 pt-8">
          <p className="text-slate-500">
            Made with ❤️ for students • Stay updated with the latest exam
            notifications
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ExamNotifications;
