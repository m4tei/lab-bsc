#include <stdio.h>
#include "medii.h"

int main(void)
{
    int n;

    printf("Numarul de valori N = ");
    if (scanf("%d", &n) != 1 || n <= 0) {
        fprintf(stderr, "Eroare: N trebuie sa fie un numar intreg strict pozitiv.\n");
        return 1;
    }

    int valori[n];

    for (int i = 0; i < n; i++) {
        printf("x%d = ", i + 1);
        if (scanf("%d", &valori[i]) != 1 || valori[i] <= 0) {
            fprintf(stderr, "Eroare: fiecare valoare trebuie sa fie un intreg strict pozitiv.\n");
            return 1;
        }
    }

    printf("Media aritmetica = %.6f\n", medie_aritmetica(valori, n));
    printf("Media geometrica = %.6f\n", medie_geometrica(valori, n));

    return 0;
}
