export const getDaysRemaining = (date) => {
  if (!date) return null;

  const today = new Date();

  const currentDate = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const expiryDate = new Date(`${date}T00:00:00Z`).getTime();

  if (Number.isNaN(expiryDate)) return null;

  const difference = expiryDate - currentDate;

  return Math.ceil(difference / (1000 * 60 * 60 * 24));
};