#include <math.h>
#include <stdio.h>

int main(void)
{
    double grade;

    printf("Unghiul (in grade) = ");
    if (scanf("%lf", &grade) != 1 || !isfinite(grade)) {
        fprintf(stderr, "Eroare: introduceti un unghi numeric valid.\n");
        return 1;
    }

    double radiani = grade * acos(-1.0) / 180.0;

    /* Tangenta nu este definita pentru 90 + k * 180 grade. */
    if (fmod(grade - 90.0, 180.0) == 0.0) {
        printf("Tangenta nu este definita pentru acest unghi.\n");
        printf("Cotangenta nu se calculeaza deoarece tangenta nu este definita.\n");
        return 0;
    }

    double tangenta = tan(radiani);
    printf("tan(%.6f grade) = %.6f\n", grade, tangenta);

    /* Cotangenta nu este definita pentru multiplii de 180 grade. */
    if (fmod(grade, 180.0) == 0.0) {
        printf("Cotangenta nu este definita pentru acest unghi.\n");
    } else {
        printf("cot(%.6f grade) = %.6f\n", grade, 1.0 / tangenta);
    }

    return 0;
}
