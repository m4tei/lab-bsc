#include <math.h>
#include "medii.h"

double medie_aritmetica(const int valori[], int n)
{
    long double suma = 0.0L;

    for (int i = 0; i < n; i++) {
        suma += valori[i];
    }

    return (double)(suma / n);
}

double medie_geometrica(const int valori[], int n)
{
    double suma_logaritmilor = 0.0;

    for (int i = 0; i < n; i++) {
        suma_logaritmilor += log((double)valori[i]);
    }

    return exp(suma_logaritmilor / n);
}
