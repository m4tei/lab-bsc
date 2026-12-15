#include <math.h>
#include <stdio.h>

int main(void)
{
    int n;

    printf("Numarul de valori N = ");
    if (scanf("%d", &n) != 1 || n <= 0) {
        fprintf(stderr, "Eroare: N trebuie sa fie un numar intreg strict pozitiv.\n");
        return 1;
    }

    double suma_logaritmilor = 0.0;

    for (int i = 0; i < n; i++) {
        int valoare;

        printf("x%d = ", i + 1);
        if (scanf("%d", &valoare) != 1 || valoare <= 0) {
            fprintf(stderr, "Eroare: fiecare valoare trebuie sa fie un intreg strict pozitiv.\n");
            return 1;
        }

        suma_logaritmilor += log((double)valoare);
    }

    /* MG = exp((ln(x1) + ... + ln(xN)) / N) */
    double media_geometrica = exp(suma_logaritmilor / n);

    printf("Media geometrica = %.6f\n", media_geometrica);

    return 0;
}
