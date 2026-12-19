---
title: Plantilla de artículo
description: Una o dos frases que resumen la idea. Aparecen en los listados, en Google y al compartir el enlace.
date: 2026-12-19
topic: solid
draft: true
---

Empieza por el problema: qué pasaba, en qué contexto y por qué importa. Este artículo es un borrador, así que solo lo ves tú con `npm run dev`.

## El problema

Describe el caso concreto. Un trozo de código corto suele explicarlo mejor que un párrafo:

```swift
final class CheckoutViewModel {
    private let api = URLSession.shared
}
```

## La solución

Enseña el cambio y explica **por qué** lo hiciste así.

```swift
protocol OrderSending: Sendable {
    func send(_ order: Order) async throws
}

final class CheckoutViewModel {
    private let orders: any OrderSending

    init(orders: any OrderSending) {
        self.orders = orders
    }
}
```

> Usa una cita para la idea con la que quieres que se queden.

## Cuándo no lo haría

| Situación | Qué haría |
| --- | --- |
| Prototipo de usar y tirar | Dejar la dependencia directa |
| Módulo compartido | Definir el protocolo desde el principio |

## Para terminar

- Qué aprendiste
- Qué harías distinto
- Enlaces, como la [documentación de Swift](https://www.swift.org/documentation/)
