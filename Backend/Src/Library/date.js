
export const formatDate = (date) => {
    try {
        const d = new Date(date);
        const day = d.getDate().toString().padStart(2, '0');
        const month = d.toLocaleString('en-US', { month: 'short' }).toUpperCase();
        const year = d.getFullYear().toString().slice(-2);
        return `${day}${month}${year}`;
    } catch (e) {
        console.log("formatDate_err", e);
    }
}