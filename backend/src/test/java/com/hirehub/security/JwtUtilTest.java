package com.hirehub.security;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class JwtUtilTest {

    private JwtUtil jwtUtil;

    @BeforeEach
    void setUp() {
        jwtUtil = new JwtUtil();
        ReflectionTestUtils.setField(jwtUtil, "secret", "test-secret-key-for-unit-tests-must-be-long-enough-256bit");
        ReflectionTestUtils.setField(jwtUtil, "expirationMs", 3600000L);
    }

    @Test
    void generatesAndValidatesToken() {
        String token = jwtUtil.generateToken("candidate@hirehub.test", 1L, "CANDIDATE");

        assertEquals("candidate@hirehub.test", jwtUtil.extractEmail(token));
        assertEquals(1L, jwtUtil.extractUserId(token));
        assertEquals("CANDIDATE", jwtUtil.extractRole(token));
        assertTrue(jwtUtil.isTokenValid(token, "candidate@hirehub.test"));
    }

    @Test
    void rejectsTokenForWrongEmail() {
        String token = jwtUtil.generateToken("employer@hirehub.test", 2L, "EMPLOYER");
        assertEquals(false, jwtUtil.isTokenValid(token, "someone-else@hirehub.test"));
    }
}
