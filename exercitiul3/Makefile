CC = gcc
CFLAGS = -Wall -Wextra
LDLIBS = -lm

TARGET = medii
OBJECTS = main.o medii.o

.PHONY: all clean

all: $(TARGET)

$(TARGET): $(OBJECTS)
	$(CC) -o $@ $(OBJECTS) $(LDLIBS)

main.o: main.c medii.h
	$(CC) $(CFLAGS) -c main.c

medii.o: medii.c medii.h
	$(CC) $(CFLAGS) -c medii.c

clean:
	rm -f $(TARGET) $(OBJECTS)
