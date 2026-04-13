const sum_to_n_a = n => {
    if (typeof n !== 'number') return null;
    if (n < 0) return null;
    if (n === 0) return 0;
    return n + sum_to_n_a(n - 1);
};

const sum_to_n_b = n => {
    if (typeof n !== 'number') return null;
    if (n < 0) return null;
    for (let i = n - 1; i > 0; i--) n += i;
    return n;
};

const sum_to_n_c = n => {
    if (typeof n !== 'number') return null;
    if (n < 0) return null;
    return n * (n + 1) / 2;
};