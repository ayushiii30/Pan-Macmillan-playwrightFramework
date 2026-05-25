import winston from 'winston';

const logger = winston.createLogger({

    level: 'info',

    format: winston.format.simple(),

    transports: [

        new winston.transports.File({

            filename: 'logs/execution.log',

            options: {
                flags: 'w'
            }

        })

    ]

});

export default logger;