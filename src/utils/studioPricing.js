function computeStudioPrices(settings, frontElements = [], backElements = []) {
  const baseRegular = Math.min(349, Math.max(299, Number(settings?.base_regular_price ?? 299)));
  const baseDiscounted = Math.min(250, Math.max(200, Number(settings?.base_discounted_price ?? 200)));

  const front = Array.isArray(frontElements) ? frontElements : [];
  const back = Array.isArray(backElements) ? backElements : [];
  const hasBothSides = front.length > 0 && back.length > 0;
  const imageCount = [...front, ...back].filter((el) => el && el.type === 'image').length;

  const rawDiscounted = baseDiscounted + (hasBothSides ? 15 : 0) + imageCount * 15;
  const rawRegular = baseRegular + (hasBothSides ? 20 : 0) + imageCount * 15;

  const discountedPrice = Math.round(Math.min(250, Math.max(200, rawDiscounted)));
  const regularPrice = Math.round(Math.min(349, Math.max(299, rawRegular)));
  const savings = regularPrice - discountedPrice;
  const discountPercent = Math.round((savings / regularPrice) * 100);

  return {
    regularPrice,
    discountedPrice,
    savings,
    discountPercent
  };
}

module.exports = { computeStudioPrices };
