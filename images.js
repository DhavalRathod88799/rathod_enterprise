const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;
const px = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;

export const images = {
  hero: px(189474),
  heroFire: u('photo-1633092228879-d6a88c22e7bc'),
  firefighter: px(5965211),
  extinguisherWall: u('photo-1722227089176-a981d2544b5f'),
  extinguishers: px(18329661),
  hospitalA: u('photo-1587351021821-f871837248c6'),
  hospitalB: u('photo-1586773860418-d37222d8fce3'),
  hospitalC: px(668300),
  hospitalD: u('photo-1626315869436-d6781ba69d6e'),
  plantA: u('photo-1566221857770-508d35ee6220'),
  plantB: u('photo-1588011930968-eadac80e6a5a'),
  plantC: u('photo-1509390288171-ce2088f7d08e'),
  plantD: px(32399141),
  campusA: u('photo-1598463035674-3ded88d65be2'),
  campusB: u('photo-1762537766077-17b2c4de6d9a'),
  buildingA: px(16981588),
  buildingB: u('photo-1759329173565-3413991a4345'),
};
