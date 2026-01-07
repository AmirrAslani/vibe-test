import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Container,
  TextField,
  Typography,
  Paper,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

import { CSS } from "@dnd-kit/utilities";
import {
  DndContext,
  closestCenter,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { ITask } from "@/interface/vibe.interface";


// Sortable Item
function SortableTask({
  task,
  onToggle,
}: {
  task: ITask;
  onToggle: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Paper
      ref={setNodeRef}
      style={style}
      {...attributes}
      sx={{
        p: 2,
        display: "flex",
        alignItems: "center",
        gap: 2,
        opacity: task.completed ? 0.6 : 1,
      }}
    >
      <Box
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        sx={{ pointerEvents: "auto" }}
      >
        <Checkbox
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
      </Box>

      <Box
        flex={1}
        {...listeners}
        sx={{
          cursor: "grab",
          "&:active": {
            cursor: "grabbing",
          },
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            textDecoration: task.completed ? "line-through" : "none",
          }}
        >
          {task.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {task.description}
        </Typography>
      </Box>
    </Paper>
  );
}

export default function TaskManager() {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [filter, setFilter] = useState<"all" | "completed" | "active">("all");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [titleError, setTitleError] = useState("");
  const [descriptionError, setDescriptionError] = useState("");

  /* Validate Title */
  const validateTitle = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Title is required";
    }
    if (trimmed.length < 2) {
      return "Title must be at least 2 characters";
    }
    if (trimmed.length > 100) {
      return "Title must not exceed 100 characters";
    }
    return "";
  };

  /* Validate Description */
  const validateDescription = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Description is required";
    }
    if (trimmed.length < 8) {
      return "Description must be at least 8 characters";
    }
    if (trimmed.length > 500) {
      return "Description must not exceed 500 characters";
    }
    return "";
  };

  /* Handle Title Change */
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTitle(value);
    if (titleError) {
      setTitleError(validateTitle(value));
    }
  };

  /* Handle Description Change */
  const handleDescriptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDescription(value);
    if (descriptionError) {
      setDescriptionError(validateDescription(value));
    }
  };

  /* Add Task */
  const addTask = () => {
    const titleValidation = validateTitle(title);
    const descriptionValidation = validateDescription(description);

    setTitleError(titleValidation);
    setDescriptionError(descriptionValidation);

    if (titleValidation || descriptionValidation) {
      return;
    }

    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim(),
        completed: false,
      },
    ]);

    setTitle("");
    setDescription("");
    setTitleError("");
    setDescriptionError("");
  };

  /* Toggle Completed */
  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  /* Drag End */
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setTasks((items) => {
      const oldIndex = items.findIndex((i) => i.id === active.id);
      const newIndex = items.findIndex((i) => i.id === over.id);
      return arrayMove(items, oldIndex, newIndex);
    });
  };

  /* Filtered Tasks */
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true;
  });

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Task Manager
      </Typography>

      {/* Add Task */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Stack spacing={2}>
          <TextField
            label="Title"
            value={title}
            onChange={handleTitleChange}
            error={!!titleError}
            helperText={titleError}
            fullWidth
            required
          />
          <TextField
            label="Description"
            value={description}
            onChange={handleDescriptionChange}
            error={!!descriptionError}
            helperText={descriptionError}
            fullWidth
            multiline
            rows={3}
            required
          />
          <Button variant="contained" onClick={addTask}>
            Add Task
          </Button>
        </Stack>
      </Paper>

      {/* Filter */}
      <ToggleButtonGroup
        value={filter}
        exclusive
        onChange={(_, value) => value && setFilter(value)}
        sx={{ mb: 3 }}
        fullWidth
      >
        <ToggleButton value="all">All</ToggleButton>
        <ToggleButton value="active">Active</ToggleButton>
        <ToggleButton value="completed">Completed</ToggleButton>
      </ToggleButtonGroup>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <Paper sx={{ p: 3, textAlign: "center" }}>
          <Typography variant="body1" color="text.secondary">
            No items
          </Typography>
        </Paper>
      ) : (
        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={filteredTasks.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <Stack spacing={2}>
              {filteredTasks.map((task) => (
                <SortableTask
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                />
              ))}
            </Stack>
          </SortableContext>
        </DndContext>
      )}
    </Container>
  );
}
