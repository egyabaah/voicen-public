export default function normalizeTtsRate(rate: number): number {
    if (rate < 1.0) {
        // Reverse the first equation
        return rate / 2;
    } else {
        // Reverse the second equation
        return (rate + 1) / 4;
    }
}