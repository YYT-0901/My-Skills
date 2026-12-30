package @@PACKAGE@@.infrastructure.minio;

import io.minio.MinioClient;
import io.minio.PutObjectArgs;
import io.minio.errors.MinioException;
import java.io.IOException;
import java.io.InputStream;
import java.security.GeneralSecurityException;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Profile;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

@Service
@Profile("!local")
@RequiredArgsConstructor
public class MinioService {

    private final MinioClient minioClient;
    private final MinioProperties properties;

    public String upload(MultipartFile file) throws IOException, MinioException, GeneralSecurityException {
        String objectName = UUID.randomUUID().toString();
        String filename = file.getOriginalFilename();
        if (StringUtils.hasText(filename)) {
            objectName += "-" + filename.replaceAll("[\\\\/\\p{Cntrl}]", "_");
        }
        String contentType = file.getContentType();
        try (InputStream stream = file.getInputStream()) {
            minioClient.putObject(PutObjectArgs.builder()
                    .bucket(properties.getBucketName())
                    .object(objectName)
                    .stream(stream, file.getSize(), -1)
                    .contentType(StringUtils.hasText(contentType) ? contentType : MediaType.APPLICATION_OCTET_STREAM_VALUE)
                    .build());
        }
        return objectName;
    }
}
