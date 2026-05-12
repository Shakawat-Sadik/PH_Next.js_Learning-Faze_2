"use client";

import { Card } from "@heroui/react";
import { Button, Input, Label, Modal, Surface, TextField } from "@heroui/react";
import { Mail01Icon } from "@hugeicons/core-free-icons/index";
import { Add02Icon } from "@hugeicons/core-free-icons/index";
import { HugeiconsIcon } from "@hugeicons/react";

export function CreateTask({createTaskAction}) {
  return (
    <Modal>
      <Button
        variant="secondary"
        className="col-span-3 flex justify-center items-center w-full h-full flex-1 text-9xl text-accent-foreground"
        asChild
      >
        <Card className="flex justify-center items-center h-full flex-1">
          <Card.Content>
            <HugeiconsIcon
              icon={Add02Icon}
              className="text-accent-foreground"
            />
          </Card.Content>
        </Card>
      </Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md text-accent-foreground">
            <Modal.CloseTrigger className="bg-accent text-accent-foreground" />
            <Modal.Header>
              <Modal.Icon className="bg-accent text-accent-foreground">
                <HugeiconsIcon
                  icon={Mail01Icon}
                  className="text-accent-foreground"
                />
              </Modal.Icon>
              <Modal.Heading className="text-accent-foreground">
                Contact Us
              </Modal.Heading>
              <p className="mt-1.5 text-sm leading-5 text-accent-foreground">
                Fill out the form below and we&apos;ll get back to you. The
                modal adapts automatically when the keyboard appears on mobile.
              </p>
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <form action={createTaskAction} className="flex flex-col gap-4">
                  <TextField className="w-full" name="name" type="text">
                    <Label className="text-accent-foreground">Name</Label>
                    <Input
                      className={{
                        input:
                          "placeholder:text-primary-foreground dark:placeholder:text-primary",
                      }}
                      placeholder="Enter product name"
                    />
                  </TextField>
                  <TextField className="w-full" name="category" type="text">
                    <Label className="text-accent-foreground">Category</Label>
                    <Input
                      className={{
                        input:
                          "placeholder:text-primary-foreground dark:placeholder:text-primary",
                      }}
                      placeholder="Enter your email"
                    />
                  </TextField>
                  <TextField isInvalid={0} className="w-full" name="price" type="number">
                    <Label className="text-accent-foreground">Price</Label>
                    <Input
                      className={{
                        input:
                          "placeholder:text-primary-foreground dark:placeholder:text-primary",
                      }}
                      placeholder="Enter the price"
                    />
                  </TextField>
                  <TextField className="w-full" name="company">
                    <Label className="text-accent-foreground">Company</Label>
                    <Input
                      className={{
                        input:
                          "placeholder:text-primary-foreground dark:placeholder:text-primary",
                      }}
                      placeholder="Enter your company name"
                    />
                  </TextField>
                  <TextField className="w-full" name="stock" type="number">
                    <Label className="text-accent-foreground">Stock</Label>
                    <Input
                      className={{
                        input:
                          "placeholder:text-primary-foreground dark:placeholder:text-primary",
                      }}
                      placeholder="Enter your message"
                    />
                  </TextField>
                  <Modal.Footer>
                    <Button
                      slot="close"
                      variant="secondary"
                      className="text-accent-foreground"
                    >
                      Main page
                    </Button>
                    <Button type="submit" className="text-accent-foreground">
                      Add task
                    </Button>
                  </Modal.Footer>
                </form>
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
