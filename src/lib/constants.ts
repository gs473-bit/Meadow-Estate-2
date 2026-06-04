export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
  infinityPool: "https://images.unsplash.com/photo-1571896349842-33c89424de2d",
  exterior: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",
  junglePool: "https://images.unsplash.com/photo-1540202404-a2f29a0c2dc2",
  dining: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
  rooms: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
  farm: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
  spa: "https://images.unsplash.com/photo-1540555700478-4be289fbecef",
  gallery1: "https://images.unsplash.com/photo-1439066615861-d1af74d74000",
  gallery2: "https://images.unsplash.com/photo-1533130061792-64b345e4a833",
  
  // Keep old names mapped to some default to not break things until refactored
  coralPool: "https://images.unsplash.com/photo-1571896349842-33c89424de2d",
  volcanoPool: "https://images.unsplash.com/photo-1540555700478-4be289fbecef",
  resortPool: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",
};

export const getImageUrl = (baseId: string, w = 3840, q = 100) => `${baseId}?w=${w}&q=${q}&fit=crop&auto=format`;


export const VIDEOS = {
  jungleHero:
    "https://assets.mixkit.co/videos/preview/mixkit-misty-mountains-and-a-forest-8051-large.mp4",
  roomsHero:
    "https://assets.mixkit.co/videos/preview/mixkit-waterfall-in-forest-2213-large.mp4",
  diningHero:
    "https://assets.mixkit.co/videos/preview/mixkit-pouring-wine-in-a-glass-from-above-drop-and-waves-slow-motion-23749-large.mp4",
  galleryHero:
    "https://assets.mixkit.co/videos/preview/mixkit-moving-through-a-bamboo-forest-4482-large.mp4",
  experiencesHero:
    "https://assets.mixkit.co/videos/preview/mixkit-birds-flying-over-the-sea-1205-large.mp4",
  bookingHero:
    "https://assets.mixkit.co/videos/preview/mixkit-beautiful-landscape-of-a-lake-and-mountains-4303-large.mp4",
};
