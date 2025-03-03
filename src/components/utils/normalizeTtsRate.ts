export default function normalizeTtsRate(rate: number): number {
    if (rate < 1.0) {
        // Reverse the first equation
        return rate / 2;
    } else if (rate <= 2.0) {
        // Reverse the second equation
        return (rate + 1) / 4;
    } else {
        return ((rate - 2) / 3) * (0.99 - ((2 + 1) / 4)) + ((2 + 1) / 4); 
        // Scale from (2.0 → 5.0) smoothly to reach 0.99
    }
}