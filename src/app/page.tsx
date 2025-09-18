"use client";
import { Button, Group, Text } from "@mantine/core";
import { Dropzone, MS_EXCEL_MIME_TYPE } from "@mantine/dropzone";
import { IconFile, IconUpload, IconX } from "@tabler/icons-react";
import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  return (
    <Dropzone
      className="flex h-full w-full items-center justify-center"
      maxFiles={1}
      onDrop={(files) => setFile(files[0])}
      onReject={(files) => console.log("rejected files", files)}
      maxSize={5 * 1024 ** 2}
      accept={MS_EXCEL_MIME_TYPE}
    >
      <Group justify="center" gap="xl" mih={220} style={{ pointerEvents: "none" }}>
        <Dropzone.Accept>
          <IconUpload size={52} color="var(--mantine-color-blue-6)" stroke={1.5} />
        </Dropzone.Accept>
        <Dropzone.Reject>
          <IconX size={52} color="var(--mantine-color-red-6)" stroke={1.5} />
        </Dropzone.Reject>

        <Dropzone.Idle>
          <IconFile size={52} color={file ? "green" : "var(--mantine-color-dimmed)"} stroke={1.5} />
        </Dropzone.Idle>

        <div>
          <Text size="xl" inline>
            {file ? file.name : "Seleccione o arrastre un archivo aqui"}
          </Text>
          <Text size="sm" c="dimmed" inline mt={7}>
            {file
              ? "Archivo listo para importar"
              : "Puede adjuntar un archivo a la vez, con formato xlsx"}
          </Text>
        </div>
      </Group>
      {file && (
        <div className="flex w-full justify-center gap-5">
          <Button
            style={{ pointerEvents: "all" }}
            color="green"
            variant="outline"
            onClick={(e) => {
              e.stopPropagation();
              setFile(null);
            }}
          >
            importar
          </Button>
          <Button
            style={{ pointerEvents: "all" }}
            color="red"
            variant="outline"
            onClick={(e) => {
              e.stopPropagation();
              setFile(null);
            }}
          >
            Cancelar
          </Button>
        </div>
      )}
    </Dropzone>
  );
}
