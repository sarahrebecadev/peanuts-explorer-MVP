package br.com.peanutsexplorer.common;

import br.com.peanutsexplorer.character.service.CharacterNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.Map;

@RestControllerAdvice
public class ApiExceptionHandler {
    @ExceptionHandler(CharacterNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public Map<String, Object> notFound(CharacterNotFoundException ex) {
        return Map.of("timestamp", Instant.now().toString(), "status", 404, "error", ex.getMessage());
    }

    @ExceptionHandler({IllegalArgumentException.class, jakarta.validation.ConstraintViolationException.class})
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, Object> badRequest(Exception ex) {
        return Map.of("timestamp", Instant.now().toString(), "status", 400, "error", ex.getMessage());
    }
}