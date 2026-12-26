# Flowing Gradient

Shader for Designers · Lesson 08

[Open full slide deck](../../../slides/08-flowing-gradient/en/dist/index.html)

## Final Result

[Final Result](../../../slides/08-flowing-gradient/en/dist/index.html#slide-1)

Hello, everyone. Today we’ll look at how to make this flowing gradient.

Last time we made a grainy gradient. We’ll build today’s effect on top of that.

## Start with Grayscale Grain

[Start with Grayscale Grain](../../../slides/08-flowing-gradient/en/dist/index.html#slide-2)

Here’s the grain we made with `hash()` last time. Each square has a random value, and we’ve shown those values as different shades of gray.

Each square here actually contains quite a few pixels. I’ve marked two squares, A and B. **How can we put a gradient between these two distinct shades?**

## Interpolate Between Two Samples

[Interpolate Between Two Samples](../../../slides/08-flowing-gradient/en/dist/index.html#slide-3)

To make a gradient, we first need to **interpolate**. We start with two fixed values and fill in values between them so that one gradually changes into the other.

The gray values of our two squares are 0.38 and 0.84. We can use those as the endpoints.

For the midpoint, we just add the two values and divide by 2. **But how do we find the value at any position between them?**

The formula looks a lot like the one we saw for `mix()`. Multiply the first value by one minus the current position, then add the second value times the current position.

Let’s drag the slider. When `t` is 0.73, we get `0.38 × (1 − 0.73) + 0.84 × 0.73 = 0.7158`. This is the general formula for linear interpolation we saw when we covered `mix()`.

## Interpolate Horizontally, Then Vertically

[Interpolate Horizontally, Then Vertically](../../../slides/08-flowing-gradient/en/dist/index.html#slide-4)

So far we’ve interpolated in one direction. We’re working in two dimensions, so to fill the whole area we also need to interpolate vertically.

Let’s look at **bilinear interpolation**. Once we do that, the gradient fills the entire area.

**What would happen if we applied this gradient to the whole image we saw earlier?**

**First, how do we implement bilinear interpolation in code?** It’s pretty simple. We interpolate horizontally along the bottom and top edges. Once we have `bottom` and `top`, we interpolate vertically between those two values.

The result, `n`, is the gray value after interpolating in both dimensions.

## Generate Grayscale Noise

[Generate Grayscale Noise](../../../slides/08-flowing-gradient/en/dist/index.html#slide-5)

**Once we have a gradient in one cell, what happens when we apply it to the whole image?**

Now we have a random gradient across the entire image. Some areas are black, some are white, and some fall in between. It looks a little messy, but the shades blend together more than they did in the grain we started with.

There’s a small detail here. We can still see lines along the edges of the cells. We’ll look at how to get rid of those in a moment.

**How do we get this noise gradient in all those cells?**

First we multiply the current fragment’s `uv` by 8, giving us `vec2 p = uv * 8.0`. As you may remember, that divides the image into an 8 × 8 grid.

With `floor(p)`, we get the `id` of the current cell. Each cell has its own `id`. With `fract(p)`, we get **the fragment’s position inside that cell**.

Next we find the values at the four corners using the same `hash()` function we introduced last time. We start at `id`. Adding 1 horizontally takes us to the right, at `id + vec2(1.0, 0.0)`. Adding 1 vertically takes us up, to `id + vec2(0.0, 1.0)`. The diagonally opposite corner is at `id + vec2(1.0, 1.0)`.

That gives us all four gray values. We use the same bilinear interpolation to get a gradient inside the cell. Put all those gradients together and we get the image you see here.

## Soften Transitions with `smoothstep()`

[Soften Transitions with smoothstep()](../../../slides/08-flowing-gradient/en/dist/index.html#slide-6)

**How can we make the lines between the cells less noticeable?** We’ll use a function we’ve seen before, `smoothstep()`.

Drag the divider to compare the two. With linear interpolation the boundaries are still very clear. With `smoothstep()`, the transition is so gradual that the edges almost disappear. That has a lot to do with how `smoothstep()` works.

**How do we use `smoothstep()` to make this transition smoother?** We just wrap `fract(p)` in `smoothstep()`, giving us `smoothstep(0.0, 1.0, fract(p))`.

Now we have a gradient in shades of gray. Let’s tidy up the code and pull that calculation into a function called `valueNoise()`. We’re going to use it several times, so we’ll define it now.

## Color the Noise

[Color the Noise](../../../slides/08-flowing-gradient/en/dist/index.html#slide-7)

**Now that we have a range of grays, how do we add color?** We can layer several colors. I tried four here. They fill out the image and give us some variation in color.

You can see the four colors in the code. Again, we interpolate between them with `mix()`. Each time, **the current gray value determines the color**. Our grayscale gradient is now a gradient that moves through several colors.

We’re already very close to the effect we saw at the start. **How can we set the image in motion and make the gradient flow?**

First, let’s pull this part of the code into another function, `getColor()`. It takes a gray value and works out the color at that point using the same four colors.

## Make the Colors Flow

[Make the Colors Flow](../../../slides/08-flowing-gradient/en/dist/index.html#slide-8)

Let’s start with the still noise image again. The simplest way to animate it is to slide it horizontally or vertically. That’s easy enough to do. You can see the result here, but I’d also like the shapes themselves to change as they move.

Something like this. We can adjust the distortion strength here, too. Different strengths give the image a different look.

**So how did we make this effect?**

First we need `uTime`, the time passed in from outside the shader. We want the whole image to change over time.

Then we use `valueNoise()` in both the horizontal and vertical directions. Think of `valueNoise()` as another way to generate random values. We get one value for the horizontal component `x` and another for the vertical component `y`. Put them together and we have a two-dimensional vector, `flow`.

We add the `offset` from `flow` to our original coordinates `p`, then add the movement over time. We pass the resulting `q` into `valueNoise()` to get a gray value and use that to calculate the final color.

Now the colors change and **the shapes themselves flow**. In our earlier 8 × 8 grid, the sample points were fixed. Now the offset varies from point to point, so some transitions spread out and others get squeezed together. That gives the whole image a more random feel.

Let’s change a value and see what happens. In `(uv - 0.5) * 3.5`, lower `3.5` to `0.5`. It feels like zooming in, as though we’re interpolating over a very small area. Raise it to `8.5` and **more shapes fit into the image**.

Try adjusting these values yourself. In shader programming there often isn’t a single prescribed value for a parameter. It depends on the effect you’re after. Once you have the rough shapes in place, you can keep changing the values to see what gets you closer to the look you want.

We can also expose these parameters as controls for designers or artists. That way they can fine-tune the effect themselves.

OK, that’s it for today. We started with the grainy gradient from the last lesson and turned it into a flowing gradient. Thanks, everyone. Bye!
