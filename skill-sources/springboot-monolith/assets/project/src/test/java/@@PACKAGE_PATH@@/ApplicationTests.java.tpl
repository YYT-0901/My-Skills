package @@PACKAGE@@;

import @@PACKAGE@@.common.BusinessException;
import @@PACKAGE@@.common.Result;
import @@PACKAGE@@.infrastructure.redis.RedisService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@ActiveProfiles("local")
@AutoConfigureMockMvc
@Import(ApplicationTests.ProbeController.class)
class ApplicationTests {

    @Autowired
    private MockMvc mvc;

    @Test
    void infrastructureIsDiscovered(@Autowired RedisService service) {
        assertThat(service).isNotNull();
    }

    @Test
    void healthDoesNotRequireExternalServices() throws Exception {
        mvc.perform(get("/actuator/health"))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("UP"));
    }

    @Test
    void responseKeepsBusinessCodesSeparateFromHttpStatus() throws Exception {
        mvc.perform(get("/_probe").param("value", "1"))
                .andExpect(status().isOk()).andExpect(jsonPath("$.data").value(1));
        mvc.perform(get("/_probe").param("value", "abc"))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.code").value(600));
        mvc.perform(get("/_probe").param("value", "0"))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.message").value("数值不能为零"));
        mvc.perform(get("/_probe").param("value", "-1"))
                .andExpect(status().isConflict()).andExpect(jsonPath("$.code").value(601));
        mvc.perform(get("/_missing"))
                .andExpect(status().isNotFound()).andExpect(jsonPath("$.code").value(404));
    }

    @RestController
    static class ProbeController {

        @GetMapping("/_probe")
        Result<Integer> probe(@RequestParam int value) {
            if (value == 0) {
                throw new BusinessException("数值不能为零");
            }
            if (value < 0) {
                throw new DuplicateKeyException("模拟主键冲突");
            }
            return Result.ok(value);
        }
    }
}
